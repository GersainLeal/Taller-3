import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Country } from '../interfaces/countries.interface';
import { CountriesService } from './countries.service';

describe('CountriesService', () => {
  let service: CountriesService;
  let httpMock: HttpTestingController;

  const mockCountries: Country[] = [
    {
      name: { common: 'Colombia', official: 'Republic of Colombia' },
      capital: ['Bogotá'],
      region: 'Americas',
      population: 50882891,
      flags: { png: 'https://flagcdn.com/w320/co.png', svg: 'https://flagcdn.com/co.svg' },
      cca2: 'CO',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });

    service = TestBed.inject(CountriesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('getAllCountries debería realizar una petición GET y retornar países', () => {
    service.getAllCountries().subscribe((countries) => {
      expect(countries).toEqual(mockCountries);
      expect(countries.length).toBe(1);
    });

    const req = httpMock.expectOne('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,cca2');
    expect(req.request.method).toBe('GET');
    req.flush(mockCountries);
  });
});
