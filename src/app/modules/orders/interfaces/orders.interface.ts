export interface Order {
  id: number;
  customer: string;
  total: number;
  status: OrderStatus;
}

export type OrderStatus = 'Pendiente' | 'Procesando' | 'Entregado' | 'Cancelado';
