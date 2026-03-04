/**
 * Interfaz principal que representa un país.
 *
 * @remarks
 * Se utiliza para tipar la respuesta de la API RestCountries
 * en el módulo `countries`.
 */
export interface Country {
  /** Nombre común y oficial del país. */
  name: CountryName;

  /** Capital o lista de capitales del país. */
  capital?: string[];

  /** Región geográfica del país. */
  region: string;

  /** Cantidad de habitantes del país. */
  population: number;

  /** Información de banderas del país. */
  flags: CountryFlags;

  /** Código ISO 3166-1 alpha-2 del país. */
  cca2: string;
}

/**
 * Representa los nombres del país.
 */
export interface CountryName {
  /** Nombre común del país. */
  common: string;

  /** Nombre oficial del país. */
  official: string;
}

/**
 * Representa las URLs de las banderas del país.
 */
export interface CountryFlags {
  /** URL de la bandera en formato PNG. */
  png: string;

  /** URL de la bandera en formato SVG. */
  svg: string;

  /** Texto alternativo descriptivo de la bandera. */
  alt?: string;
}
