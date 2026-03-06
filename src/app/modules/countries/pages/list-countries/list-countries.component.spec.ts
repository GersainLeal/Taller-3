import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';
import { CountriesService } from '../../services/countries.service';
import { ListCountriesComponent } from './list-countries.component';
import { TableCountriesComponent } from '../../components/table-countries/table-countries.component';
import { Country } from '../../interfaces/countries.interface';
import { SharedModule } from '../../../shared/shared-module';

describe('ListCountriesComponent', () => {
  let component: ListCountriesComponent;
  let fixture: ComponentFixture<ListCountriesComponent>;
  let countriesService: CountriesService;

  const mockCountries: Country[] = [
    {
      name: { common: 'Colombia', official: 'Republic of Colombia' },
      capital: ['Bogotá'],
      region: 'Americas',
      population: 50882891,
      flags: { png: 'https://flagcdn.com/w320/co.png', svg: 'https://flagcdn.com/co.svg' },
      cca2: 'CO',
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, SharedModule],
      declarations: [ListCountriesComponent, TableCountriesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListCountriesComponent);
    component = fixture.componentInstance;
    countriesService = TestBed.inject(CountriesService);
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería llamar a getAllCountries al iniciar', () => {
    const spyGetAllCountries = jest.spyOn(countriesService, 'getAllCountries').mockReturnValue(of(mockCountries));
    fixture.detectChanges();
    expect(spyGetAllCountries).toHaveBeenCalled();
  });

  it('debería asignar los países recibidos del servicio', () => {
    jest.spyOn(countriesService, 'getAllCountries').mockReturnValue(of(mockCountries));
    fixture.detectChanges();
    expect(component.countries).toEqual(mockCountries);
  });

  it('debería pasar los países al componente table-countries', () => {
    jest.spyOn(countriesService, 'getAllCountries').mockReturnValue(of(mockCountries));
    fixture.detectChanges();

    const tableComponent = fixture.debugElement
      .query(By.directive(TableCountriesComponent))
      .componentInstance;

    expect(tableComponent.countries).toEqual(mockCountries);
  });

  it('debería manejar el error cuando falla getAllCountries', () => {
    component.countries = [];
    const errorResponse = new Error('Error al cargar países');

    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(countriesService, 'getAllCountries').mockReturnValue(throwError(() => errorResponse));

    fixture.detectChanges();

    expect(countriesService.getAllCountries).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(errorResponse);
    expect(component.countries.length).toBe(0);
  });
});
