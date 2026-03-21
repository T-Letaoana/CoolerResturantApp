import { TestBed, ComponentFixture } from '@angular/core/testing';
import { MenuComponent } from './menu';
import { MenuService } from '../data/menu';
import { of } from 'rxjs';
import { IMenuResponse } from '../data/i-menu-response';

describe('MenuComponent', () => {
  let component: MenuComponent;
  let fixture: ComponentFixture<MenuComponent>;

  let mockMenuService: any;

  const mockMenu: IMenuResponse[] = [
    { id: 1, name: 'Bunny Chow', price: 85 },
    { id: 2, name: 'Boerewors Roll', price: 60 }
  ];

  beforeEach(() => {
    mockMenuService = {
      getMenuInformation: () => of(mockMenu)
    };

    TestBed.configureTestingModule({
      imports: [MenuComponent],
      providers: [
        { provide: MenuService, useValue: mockMenuService }
      ],
    });

    fixture = TestBed.createComponent(MenuComponent);
    component = fixture.componentInstance;
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should load menu information on init', () => {
    component.ngOnInit();
    expect(component.menuInformation()).toEqual(mockMenu);
    expect(component.menuInformation().length).toBe(2);
  });
});