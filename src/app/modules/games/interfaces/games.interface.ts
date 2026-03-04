/**
 * Interfaz que representa un juego retornado por la API FreeToGame.
 *
 * @remarks
 * Se utiliza para tipar la respuesta del servicio de juegos y
 * para renderizar la información en la tabla del módulo `games`.
 */
export interface Game {
  /** Identificador único del juego. */
  id: number;

  /** Título del juego. */
  title: string;

  /** URL de la imagen miniatura del juego. */
  thumbnail: string;

  /** Descripción corta del juego. */
  short_description: string;

  /** URL pública del juego en FreeToGame. */
  game_url: string;

  /** Género principal del juego. */
  genre: string;

  /** Plataforma donde está disponible el juego. */
  platform: string;

  /** Publicador del juego. */
  publisher: string;

  /** Desarrollador del juego. */
  developer: string;

  /** Fecha de lanzamiento del juego. */
  release_date: string;

  /** URL del perfil del juego en FreeToGame. */
  freetogame_profile_url: string;
}
