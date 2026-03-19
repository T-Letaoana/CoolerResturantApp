const express = require('express');
const http = require('http');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const { Server } = require('socket.io');

// Normally we'd use an actual database but that's to much effort so it's in memory
const db = {
    restaurant: {
        name: 'Mzansi Kitchen',
        address: '353 Festival Street',
        phone: '062 123 4567',
        description: 'Experience authentic South African flavours made with love.' +
            ' From township classics to traditional favourites —' +
            'we bring the taste of home to your plate.',
        testimonials: [
            {
                author: 'Bunny Chow',
                content: 'Durban-style curry served in a hollowed loaf of bread.'
            },
            {
                author: 'Biltong',
                content: 'Marinated and dried meat'
            },
            {
                author: 'Chicken Feet',
                content: 'Grilled chicken feet served with a spicy sauce.'
            }
        ]
    },
    menu: [
    { id: 1, name: 'Bunny Chow', price: 85 },
    { id: 2, name: 'Boerewors Roll', price: 60 },
    { id: 3, name: 'Pap and Chakalaka', price: 50 },
    { id: 4, name: 'Shisa Nyama Platter', price: 120 },
    { id: 5, name: 'Grilled Chicken Feet', price: 45 },
    { id: 6, name: 'Beef Kota', price: 70 },
    { id: 7, name: 'Vetkoek and Mince', price: 55 },
    { id: 8, name: 'Biltong Snack Pack', price: 65 },
    { id: 9, name: 'Samp and Beans', price: 50 },
    { id: 10, name: 'Malva Pudding', price: 40 },
    { id: 11, name: 'Milk Tart', price: 35 }
    ],
    employees: [
        { id: 1, username: 'admin', password: 'root', role: 'admin' },
    ],
};

// Express & socket creation
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(bodyParser.json());

// Auth stuff
const SECRET = 'supersecret';

generateToken = (user) => jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET, { expiresIn: '8h' });

authenticate = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || header.split(' ').length < 2) return res.status(401).json({ error: 'Missing token' });
    const token = header.split(' ')[1];
    try {
        req.user = jwt.verify(token, SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Invalid token' });
    }
}

requireRole = (role) => (req, res, next) => {
    if (req.user.role !== role) return res.status(401).json({ error: 'Unauthorized' });
    next();
};

//
// Endpoints from here on
//

// Get (can be used by everyone)
app.get('/restaurant/info', (req, res) => {
    console.info('/restaurant/info was called');
    res.json(db.restaurant);
});

app.get('/menu', (req, res) => {
    console.info('/menu was called');
    res.json(db.menu);
});

// Return a token if it's a valid user
app.post('/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = db.employees.find(u => u.username === username && u.password === password);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const token = generateToken(user);
    res.json({ token });
});

// Menu management (Admin & Employee only)
app.post('/menu', authenticate, (req, res) => {
    const item = { id: Date.now(), ...req.body };
    db.menu.push(item);
    io.emit('menuUpdated');
    res.json(item);
});

app.put('/menu/:id', authenticate, (req, res) => {
    const item = db.menu.find(m => m.id == req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    Object.assign(item, req.body);
    io.emit('menuUpdated');
    res.json(item);
});

app.delete('/menu/:id', authenticate, (req, res) => {
    db.menu = db.menu.filter(m => m.id != req.params.id);
    io.emit('menuUpdated');
    res.json({ success: true });
});

// Employee management (Admin only)
app.get('/employees', authenticate, requireRole('admin'), (req, res) => {
    res.json(db.employees);
});

app.post('/employees', authenticate, requireRole('admin'), (req, res) => {
    const employee = { id: Date.now(), ...req.body };
    db.employees.push(employee);
    io.emit('employeesUpdated');
    res.json(employee);
});

app.put('/employees/:id', authenticate, requireRole('admin'), (req, res) => {
    const employee = db.employees.find(e => e.id == req.params.id);
    if (!employee) return res.status(404).json({ error: 'Employee not found' });
    Object.assign(employee, req.body);
    io.emit('employeesUpdated');
    res.json(employee);
});

app.delete('/employees/:id', authenticate, requireRole('admin'), (req, res) => {
    db.employees = db.employees.filter(e => e.id != req.params.id);
    io.emit('employeesUpdated');
    res.json({ success: true });
});

app.put('/restaurant/info', authenticate, (req, res) => {
    Object.assign(db.restaurant, req.body);
    io.emit('restaurantUpdated');
    res.json(db.restaurant);
});

// Run the app and register for socket connections
io.on('connection', socket => {
    console.info('Client connected:', socket.id);
});

server.listen(3000, () => {
    console.info('Server running on http://localhost:3000');
});