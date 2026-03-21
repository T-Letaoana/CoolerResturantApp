import { inject, Injectable, signal, } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IMenuResponse } from './i-menu-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  http = inject(HttpClient);
  readonly apiUrl = signal ('http://localhost:3000');

  getMenuInformation(): Observable<IMenuResponse[]> {
  return this.http.get<IMenuResponse[]>(this.apiUrl() + '/menu');
 }
}
