import { Component, OnInit, inject } from '@angular/core';
import { Game } from '../../interfaces/games.interface';
import { GamesService } from '../../services/games.service';

/**
 * Componente contenedor del listado de juegos.
 *
 * Se encarga de consumir `GamesService` y pasar
 * la información al componente de tabla.
 */
@Component({
  selector: 'app-list-games',
  template: '<app-table-games [games]="games" ></app-table-games>',
  standalone: false,
})
export class ListGamesComponent implements OnInit {
  /** Listado de juegos obtenido desde el servicio. */
  games: Game[] = [];

  /** Servicio de juegos inyectado con `inject()`. */
  private gamesService = inject(GamesService);

  /**
   * Inicializa el componente y carga el listado de juegos.
   *
   * @remarks
   * Los juegos se ordenan por `id` ascendente para
   * facilitar su visualización en la tabla.
   */
  ngOnInit(): void {
    this.gamesService.getAllGames().subscribe({
      next: (games) => this.games = [...games].sort((a, b) => a.id - b.id),
      error: (error) => console.error(error),
    });
  }
}
