import { Component, inject, OnInit, signal } from '@angular/core';
import { RestaurantService } from '../data/restaurant';
import { sign } from 'crypto';
import { IRestaurantResponse } from '../data/i-restaurant-response';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: 'home.html',
  styleUrl: 'home.scss',
})
export class HomeComponent implements OnInit {
  restaurantService = inject(RestaurantService);
  restaurantInformation = signal<IRestaurantResponse | undefined> (undefined);

  ngOnInit(): void {
    this.restaurantService.getRestaurantInformation().subscribe(
      result => {
        this.restaurantInformation.set(result);
      }
    );
  }
}
