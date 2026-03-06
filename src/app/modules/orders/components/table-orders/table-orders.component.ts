import { Component, Input } from '@angular/core';
import { Order } from '../../interfaces/orders.interface';
import { BadgeType } from '../../../shared/interfaces/badge.interface';

/**
 * Componente de tabla de ordenes.
 *
 * Se utiliza para mostrar un listado de ordenes en una tabla,
 * incluyendo cliente, total y estado de cada orden.
 *
 * @remarks
 * Recibe las ordenes desde un componente padre por medio del Input `orders`
 * y utiliza `statusMap` para mapear el estado a un tipo de badge.
 */
@Component({
  selector: 'app-table-orders',
  templateUrl: './table-orders.component.html',
  standalone: false,
})
export class TableOrdersComponent {
  /**
   * Listado de ordenes que se mostraran en la tabla.
   * @type {Order[]}
   */
  @Input() orders: Order[] = [];

  /**
   * Mapeo de estados de orden a tipos de Badge.
   * @type {Record<Order['status'], BadgeType>}
   */
  statusMap: Record<Order['status'], BadgeType> = {
    'Pendiente': 'warning',
    'Procesando': 'info',
    'Entregado': 'success',
    'Cancelado': 'danger',
  };
}
