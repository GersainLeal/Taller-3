/**
 * Interfaz que representa una orden.
 *
 * Contiene la informacion basica para mostrar una orden en la UI.
 */
export interface Order {
  /** Identificador unico de la orden */
  id: number;

  /** Nombre del cliente asociado a la orden */
  customer: string;

  /** Total monetario de la orden */
  total: number;

  /** Estado actual de la orden */
  status: OrderStatus;
}

/**
 * Tipo de estados permitidos para una orden.
 */
export type OrderStatus = 'Pendiente' | 'Procesando' | 'Entregado' | 'Cancelado';
