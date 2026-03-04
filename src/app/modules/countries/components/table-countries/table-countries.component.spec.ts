import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Country } from '../../interfaces/countries.interface';
import { SharedModule } from '../../../shared/shared-module';
import { TableCountriesComponent } from './table-countries.component';

describe('TableCountriesComponent', () => {
  let component: TableCountriesComponent;
  let fixture: ComponentFixture<TableCountriesComponent>;

  const mockCountries: Country[] = [
    {
      name: { common: 'Colombia', official: 'Republic of Colombia' },
      capital: ['Bogotá'],
      region: 'Americas',
      population: 50882891,
      flags: { png: 'https://flagcdn.com/w320/co.png', svg: 'https://flagcdn.com/co.svg' },
      cca2: 'CO',
    },
    {
      name: { common: 'Argentina', official: 'Argentine Republic' },
      capital: ['Buenos Aires'],
      region: 'Americas',
      population: 45376763,
      flags: { png: 'https://flagcdn.com/w320/ar.png', svg: 'https://flagcdn.com/ar.svg' },
      cca2: 'AR',
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableCountriesComponent],
      imports: [SharedModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TableCountriesComponent);
    component = fixture.componentInstance;
    component.countries = mockCountries;
    fixture.detectChanges();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería renderizar una tabla', () => {
    const tableElement = fixture.nativeElement.querySelector('table');
    expect(tableElement).toBeTruthy();
  });

  it('debería renderizar una fila por cada país', () => {
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(mockCountries.length);
  });

  it('debería mostrar los datos del país en cada columna', () => {
    const firstRowCells = fixture.nativeElement.querySelectorAll('tbody tr')[0].querySelectorAll('th, td');

    expect(firstRowCells[0].textContent.trim()).toBe('CO');
    expect(firstRowCells[1].textContent.trim()).toBe('Colombia');
    expect(firstRowCells[2].textContent.trim()).toBe('Bogotá');
    expect(firstRowCells[3].textContent.trim()).toBe('Americas');
  });
});
