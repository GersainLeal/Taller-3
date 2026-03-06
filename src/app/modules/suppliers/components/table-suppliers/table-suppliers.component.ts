import { Component, Input } from '@angular/core';
import { Supplier, SupplierCategory } from '../../interfaces/suppliers.interface';
import { BadgeType } from '../../../shared/interfaces/badge.interface';

/**
 * Componente de tabla de proveedores.
 *
 * Muestra en formato tabular los datos de cada proveedor
 * y utiliza badges para resaltar su categoria.
 */
@Component({
  selector: 'app-table-suppliers',
  templateUrl: './table-suppliers.component.html',
  standalone: false,
})
export class TableSuppliersComponent {
  /**
   * Listado de proveedores que se mostraran en la tabla.
   * @type {Supplier[]}
   */
  @Input() suppliers: Supplier[] = [];

  /**
   * Mapeo de categorias de proveedor a tipos de Badge.
   * @type {Record<SupplierCategory, BadgeType>}
   */
  categoryMap: Record<SupplierCategory, BadgeType> = {
    'Alimentos': 'success',
    'Tecnologia': 'primary',
    'Hogar': 'warning',
    'Oficina': 'danger',
  };
}
