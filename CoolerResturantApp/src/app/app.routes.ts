import { Routes } from '@angular/router';
import { HomeComponent } from './domains/home/home/home'; 
import { MenuComponent } from './domains/menu/menu/menu';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
  { path: '**', redirectTo: '' }
];