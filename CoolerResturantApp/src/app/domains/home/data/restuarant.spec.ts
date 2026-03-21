import { TestBed } from '@angular/core/testing';
import { RestaurantService } from './restaurant';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { IRestaurantResponse } from './i-restaurant-response';

describe('RestaurantService', () => {
  let service: RestaurantService;
  let httpMock: HttpTestingController;

  const mockResponse: IRestaurantResponse = {
    name: 'Mzansi Kitchen',
    address: '353 Festival Street',
    phone: '062 123 4567',
    description: 'Test description',
    testimonials: []
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RestaurantService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(RestaurantService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch restaurant information', () => {
    service.getRestaurantInformation().subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:3000/restaurant/info');

    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });
});