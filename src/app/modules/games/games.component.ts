import { Component } from '@angular/core';

/**
 * Componente contenedor de la sección de juegos.
 *
 * @remarks
 * Este componente actúa como host de enrutamiento para el módulo,
 * renderizando sus rutas hijas mediante `<router-outlet>`.
 */
@Component({
  selector: 'app-games',
  template: `<router-outlet></router-outlet>`,
  standalone: false,
})
export class GamesComponent { }
