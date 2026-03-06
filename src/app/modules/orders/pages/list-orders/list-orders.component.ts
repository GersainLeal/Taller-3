import { Component, OnInit, inject } from '@angular/core';
import { Order } from '../../interfaces/orders.interface';
import { OrdersService } from '../../services/orders.service';

/**
 * Componente contenedor de ordenes.
 *
 * Se utiliza para gestionar y mostrar un listado de ordenes
 * utilizando el componente `TableOrdersComponent`.
 *
 * @remarks
 * Este componente consume el servicio `OrdersService` para obtener
 * las ordenes y pasarlas al componente de tabla.
 */
@Component({
  selector: 'app-list-orders',
  template: `<app-table-orders [orders]="orders"></app-table-orders>`,
  standalone: false,
})
export class ListOrdersComponent implements OnInit {
  /**
   * Listado de ordenes obtenidas desde el servicio.
   * @type {Order[]}
   */
  orders: Order[] = [];

  /**
   * Servicio para obtener ordenes.
   *
   * @remarks
   * Se inyecta utilizando la funcion `inject()` de Angular.
   */
  private ordersService = inject(OrdersService);

  /**
   * Inicializa el componente y carga las ordenes.
   *
   * @remarks
   * Se suscribe al metodo `getAllOrders()` y asigna el resultado
   * a la propiedad `orders`.
   */
  ngOnInit(): void {
    this.ordersService.getAllOrders().subscribe({
      next: (orders) => this.orders = orders,
      error: (error) => console.error(error),
    });
  }
}
