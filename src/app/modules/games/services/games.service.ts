import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Game } from '../interfaces/games.interface';

/**
 * Servicio para gestionar juegos desde una API pública.
 *
 * Consume la API de FreeToGame y retorna un arreglo tipado
 * de juegos para el módulo `games`.
 */
@Injectable({
  providedIn: 'root',
})
export class GamesService {
  /** Cliente HTTP inyectado para realizar peticiones GET. */
  private readonly http = inject(HttpClient);

  /** URL pública de la API de FreeToGame por relay CORS. */
  private readonly url = 'https://api.codetabs.com/v1/proxy?quest=https://www.freetogame.com/api/games';

  /**
   * Obtiene todos los juegos desde la API.
   *
   * @returns Observable con un arreglo de juegos (`Game[]`).
   */
  getAllGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.url);
  }
}
