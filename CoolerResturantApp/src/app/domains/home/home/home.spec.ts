import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HomeComponent } from './home';
import { RestaurantService } from '../data/restaurant';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { IRestaurantResponse } from '../data/i-restaurant-response';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  let mockRestaurantService: Partial<RestaurantService> = {};
  let mockRouter: any;

  const mockData: IRestaurantResponse = {
    name: 'Mzansi Kitchen',
    address: '353 Festival Street',
    phone: '062 123 4567',
    description: 'Test description',
    testimonials: []
  };

  beforeEach(() => {
    mockRestaurantService = {
      getRestaurantInformation: () => of(mockData)
    };

    mockRouter = {
      navigate: (path: any) => {}
    };

    TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        { provide: RestaurantService, useValue: mockRestaurantService },
        { provide: Router, useValue: mockRouter }
      ],
    });

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should load restaurant information on init', () => {
    component.ngOnInit();
    expect(component.restaurantInformation()).toEqual(mockData);
  });

  it('should navigate to menu page', () => {
    let calledPath: any = null;
    mockRouter.navigate = (path: any) => { calledPath = path; };

    component.goToMenu();
    expect(calledPath).toEqual(['/menu']);
  });
});