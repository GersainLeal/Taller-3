import { Component, Input } from '@angular/core';
import { Country } from '../../interfaces/countries.interface';
import { BadgeType } from '../../../shared/interfaces/badge.interface';

/**
 * Componente de tabla para visualizar países.
 *
 * @remarks
 * Presenta código, nombre, capital y región de cada país,
 * usando badges para destacar la región geográfica.
 */
@Component({
  selector: 'app-table-countries',
  templateUrl: './table-countries.component.html',
  standalone: false,
})
export class TableCountriesComponent {
  /** Listado de países recibido desde el componente padre. */
  @Input() countries: Country[] = [];

  /**
   * Mapeo de región a tipo de badge.
   *
   * @type {Record<string, BadgeType>}
   */
  regionMap: Record<string, BadgeType> = {
    'Africa': 'success',
    'Americas': 'primary',
    'Asia': 'danger',
    'Europe': 'warning',
    'Oceania': 'info',
    'Antarctic': 'dark',
  }

  /**
   * Obtiene el tipo de badge según la región del país.
   *
   * @param region Región geográfica del país.
   * @returns Tipo de badge para mostrar en la interfaz.
   */
  getRegionBadge(region: string): BadgeType {
    return this.regionMap[region] ?? 'secondary';
  }
}
