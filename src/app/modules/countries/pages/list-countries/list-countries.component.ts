import { Component, OnInit, inject } from '@angular/core';
import { Country } from '../../interfaces/countries.interface';
import { CountriesService } from '../../services/countries.service';

/**
 * Componente contenedor del listado de países.
 *
 * @remarks
 * Consume el servicio de países y transfiere la data
 * al componente de tabla para su renderizado.
 */
@Component({
  selector: 'app-list-countries',
  template: '<app-table-countries [countries]="countries" ></app-table-countries>',
  standalone: false,
})
export class ListCountriesComponent implements OnInit {
  /** Listado de países obtenido desde el servicio. */
  countries: Country[] = [];

  /** Servicio de países inyectado con `inject()`. */
  private countriesService = inject(CountriesService);

  /**
   * Inicializa el componente y carga los países.
   *
   * @remarks
   * Los países se ordenan por código `cca2` para mantener
   * una visualización consistente en la tabla.
   */
  ngOnInit(): void {
    this.countriesService.getAllCountries().subscribe({
      next: (countries) => this.countries = [...countries.sort((a, b) => a.cca2.localeCompare(b.cca2))],
      error: (error) => console.error(error),
    });
  }
}
