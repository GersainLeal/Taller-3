import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { Game } from '../interfaces/games.interface';

/**
 * Servicio para gestionar juegos desde una API pública.
 *
 * Se encarga de consumir la API de FreeToGame y retornar
 * un listado tipado de juegos para el módulo `games`.
 *
 * @remarks
 * El servicio aplica una estrategia de respaldo en tres niveles:
 * 1. Consulta por proxy local.
 * 2. Consulta directa a la API pública.
 * 3. Retorno de datos `fallback` si ambas peticiones fallan.
 */
@Injectable({
  providedIn: 'root',
})
export class GamesService {
  /** Cliente HTTP inyectado para realizar peticiones GET. */
  private readonly http = inject(HttpClient);

  /** URL por proxy para evitar problemas de CORS en desarrollo local. */
  private readonly proxyUrl = '/api/freetogame/api/games';

  /** URL pública directa de la API de FreeToGame. */
  private readonly directUrl = 'https://www.freetogame.com/api/games';

  /**
   * Listado mínimo de juegos de respaldo.
   *
   * @remarks
   * Este arreglo se retorna únicamente cuando fallan
   * tanto la URL por proxy como la URL directa.
   */
  private readonly fallbackGames: Game[] = [
    {
      id: 1,
      title: 'Tarisland',
      thumbnail: 'https://www.freetogame.com/g/582/thumbnail.jpg',
      short_description: 'Free to play fantasy MMORPG.',
      game_url: 'https://www.freetogame.com/open/tarisland',
      genre: 'MMORPG',
      platform: 'PC (Windows)',
      publisher: 'Level Infinite',
      developer: 'Level Infinite',
      release_date: '2024-06-22',
      freetogame_profile_url: 'https://www.freetogame.com/tarisland',
    },
    {
      id: 2,
      title: 'Warframe',
      thumbnail: 'https://www.freetogame.com/g/9/thumbnail.jpg',
      short_description: 'Free to play cooperative third-person shooter.',
      game_url: 'https://www.freetogame.com/open/warframe',
      genre: 'Shooter',
      platform: 'PC (Windows)',
      publisher: 'Digital Extremes',
      developer: 'Digital Extremes',
      release_date: '2013-03-25',
      freetogame_profile_url: 'https://www.freetogame.com/warframe',
    },
  ];

  /**
   * Obtiene todos los juegos disponibles.
   *
   * @returns Observable con un arreglo de juegos (`Game[]`).
   */
  getAllGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.proxyUrl).pipe(
      catchError(() => this.http.get<Game[]>(this.directUrl)),
      catchError(() => of(this.fallbackGames)),
    );
  }
}
