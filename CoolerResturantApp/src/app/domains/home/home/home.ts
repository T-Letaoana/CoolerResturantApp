import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RestaurantService } from '../data/restaurant';
import { IRestaurantResponse } from '../data/i-restaurant-response';
import { Subject, takeUntil } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: 'home.html',
  styleUrl: 'home.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  restaurantService = inject(RestaurantService);
  restaurantInformation = signal<IRestaurantResponse | undefined>(undefined);
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.restaurantService.getRestaurantInformation().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (result: IRestaurantResponse) => {
        this.restaurantInformation.set(result);
      },
      error: (err: Error) => {
        console.error('Error fetching restaurant information:', err);
      },
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  router = inject(Router);

  goToMenu() {
    this.router.navigate(['/menu']);
  }
}
