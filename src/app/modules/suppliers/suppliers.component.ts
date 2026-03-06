import { Component } from '@angular/core';

/**
 * Componente contenedor de la seccion de proveedores.
 *
 * Este componente funciona como contenedor de todas las rutas relacionadas
 * con proveedores, renderizando sus componentes hijos en `<router-outlet>`.
 */
@Component({
  selector: 'app-suppliers',
  template: `<router-outlet></router-outlet>`,
  standalone: false,
})
export class SuppliersComponent { }
