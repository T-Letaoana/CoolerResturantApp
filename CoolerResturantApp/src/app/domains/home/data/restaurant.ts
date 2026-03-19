import { inject, Injectable, signal, } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IRestaurantResponse } from './i-restaurant-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  http = inject(HttpClient);
  readonly apiUrl = signal ('http://localhost:3000');

  getRestaurantInformation(): Observable<IRestaurantResponse> {
    return this.http.get<IRestaurantResponse>(this.apiUrl() + '/restaurant/info');
  }
}
