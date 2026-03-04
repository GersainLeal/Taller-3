import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Country } from '../interfaces/countries.interface';

/**
 * Servicio para gestionar países desde una API pública.
 *
 * @remarks
 * Consume la API de RestCountries y retorna un arreglo tipado
 * de países para el módulo `countries`.
 */
@Injectable({
  providedIn: 'root',
})
export class CountriesService {
  /** Cliente HTTP inyectado para realizar peticiones GET. */
  private readonly http = inject(HttpClient);

  /** URL de la API pública con campos filtrados para la tabla. */
  private readonly url = 'https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,cca2';

  /**
   * Obtiene todos los países desde la API.
   *
   * @returns Observable con un arreglo de países (`Country[]`).
   */
  getAllCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(this.url);
  }
}
