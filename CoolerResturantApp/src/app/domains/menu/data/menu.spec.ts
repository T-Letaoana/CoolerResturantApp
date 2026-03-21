import { TestBed } from '@angular/core/testing';
import { MenuService } from './menu';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { IMenuResponse } from './i-menu-response';

describe('MenuService', () => {
  let service: MenuService;
  let httpMock: HttpTestingController;

  const mockMenu: IMenuResponse[] = [
    { id: 1, name: 'Bunny Chow', price: 85 },
    { id: 2, name: 'Boerewors Roll', price: 60 },
    { id: 3, name: 'Pap and Chakalaka', price: 50 }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MenuService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(MenuService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch menu information (array)', () => {
    service.getMenuInformation().subscribe((res) => {
      expect(res.length).toBe(3);
      expect(res).toEqual(mockMenu);
    });

    const req = httpMock.expectOne('http://localhost:3000/menu');

    expect(req.request.method).toBe('GET');

    req.flush(mockMenu);
  });

  it('should return menu items with id, name and price', () => {
    service.getMenuInformation().subscribe((res) => {
      res.forEach(item => {
        expect(item.id).toBeDefined();
        expect(item.name).toBeDefined();
        expect(item.price).toBeDefined();
      });
    });

    const req = httpMock.expectOne('http://localhost:3000/menu');
    req.flush(mockMenu);
  });
});