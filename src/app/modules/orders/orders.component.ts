import { Component } from '@angular/core';

/**
 * Componente contenedor de la seccion de ordenes.
 *
 * Este componente funciona como contenedor de todas las rutas relacionadas
 * con las ordenes, mostrando sus componentes hijos dentro del `<router-outlet>`.
 *
 * @remarks
 * Forma parte de la capa de presentacion y se considera un organismo.
 *
 * @example
 * ```html
 * <app-orders></app-orders>
 * ```
 */
@Component({
  selector: 'app-orders',
  template: `<router-outlet></router-outlet>`,
  standalone: false,
})
export class OrdersComponent { }
