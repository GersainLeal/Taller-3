import { Component, Input } from '@angular/core';
import { Game } from '../../interfaces/games.interface';
import { BadgeType } from '../../../shared/interfaces/badge.interface';

/**
 * Componente de tabla para visualizar juegos.
 *
 * @remarks
 * Renderiza los datos principales de cada juego y usa badges
 * para resaltar género y plataforma.
 */
@Component({
  selector: 'app-table-games',
  templateUrl: './table-games.component.html',
  standalone: false,
})
export class TableGamesComponent {
  /** Listado de juegos recibido desde el componente padre. */
  @Input() games: Game[] = [];

  /**
   * Mapeo de género a tipo de badge.
   *
   * @type {Record<string, BadgeType>}
   */
  genreMap: Record<string, BadgeType> = {
    'MMORPG': 'primary',
    'Shooter': 'danger',
    'Strategy': 'success',
    'MOBA': 'warning',
    'Racing': 'info',
    'Sports': 'secondary',
    'Card': 'dark',
    'Fighting': 'danger',
    'ARPG': 'primary',
    'Battle Royale': 'danger',
  }

  /**
   * Mapeo de plataforma a tipo de badge.
   *
   * @type {Record<string, BadgeType>}
   */
  platformMap: Record<string, BadgeType> = {
    'PC (Windows)': 'primary',
    'Web Browser': 'success',
    'PC (Windows), Web Browser': 'info',
  }

  /**
   * Obtiene el tipo de badge según el género del juego.
   *
   * @param genre Género del juego.
   * @returns Tipo de badge para mostrar en UI.
   */
  getGenreBadge(genre: string): BadgeType {
    return this.genreMap[genre] ?? 'secondary';
  }

  /**
   * Obtiene el tipo de badge según la plataforma del juego.
   *
   * @param platform Plataforma del juego.
   * @returns Tipo de badge para mostrar en UI.
   */
  getPlatformBadge(platform: string): BadgeType {
    return this.platformMap[platform] ?? 'secondary';
  }
}
