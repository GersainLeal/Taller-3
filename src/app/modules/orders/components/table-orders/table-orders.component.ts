import { Component, Input } from '@angular/core';
import { Order } from '../../interfaces/orders.interface';
import { BadgeType } from '../../../shared/interfaces/badge.interface';

@Component({
  selector: 'app-table-orders',
  templateUrl: './table-orders.component.html',
  standalone: false,
})
export class TableOrdersComponent {
  @Input() orders: Order[] = [];

  statusMap: Record<Order['status'], BadgeType> = {
    'Pendiente': 'warning',
    'Procesando': 'info',
    'Entregado': 'success',
    'Cancelado': 'danger',
  };
}
