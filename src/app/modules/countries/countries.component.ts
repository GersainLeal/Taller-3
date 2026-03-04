import { Component } from '@angular/core';

/**
 * Componente contenedor de la sección de países.
 *
 * @remarks
 * Funciona como host de enrutamiento del módulo `countries`
 * y renderiza sus rutas hijas con `<router-outlet>`.
 */
@Component({
  selector: 'app-countries',
  template: `<router-outlet></router-outlet>`,
  standalone: false,
})
export class CountriesComponent { }
