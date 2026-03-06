import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ORDERS } from '../../../core/config/orders.config';
import { Order } from '../interfaces/orders.interface';

/**
 * Servicio para gestionar ordenes.
 *
 * Se encarga de proporcionar metodos para obtener las ordenes de la aplicacion.
 * Actualmente devuelve un listado de ordenes de ejemplo definidas en `ORDERS`.
 *
 * @remarks
 * Este servicio esta registrado a nivel raiz (`providedIn: 'root'`) y puede ser
 * inyectado en cualquier componente que necesite acceder a las ordenes.
 */
@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  /**
   * Obtiene todas las ordenes disponibles.
   *
   * @returns Observable con el listado de ordenes (`Order[]`).
   */
  getAllOrders(): Observable<Order[]> {
    return of(ORDERS);
  }
}
