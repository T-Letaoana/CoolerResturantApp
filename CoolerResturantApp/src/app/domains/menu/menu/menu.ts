import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { MenuService } from '../data/menu';
import { IMenuResponse } from '../data/i-menu-response';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: 'menu.html',
  styleUrl: 'menu.scss',
})
export class MenuComponent implements OnInit, OnDestroy {
  menuService = inject(MenuService);
  menuInformation = signal<IMenuResponse[]>([]);
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.menuService.getMenuInformation().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (result: IMenuResponse[]) => {
     this.menuInformation.set(result);
 }  ,
      error: (err: Error) => {
        console.error('Error fetching menu information:', err);
      },
    });    
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
