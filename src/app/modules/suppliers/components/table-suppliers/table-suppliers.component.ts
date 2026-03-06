import { Component, Input } from '@angular/core';
import { Supplier, SupplierCategory } from '../../interfaces/suppliers.interface';
import { BadgeType } from '../../../shared/interfaces/badge.interface';

@Component({
  selector: 'app-table-suppliers',
  templateUrl: './table-suppliers.component.html',
  standalone: false,
})
export class TableSuppliersComponent {
  @Input() suppliers: Supplier[] = [];

  categoryMap: Record<SupplierCategory, BadgeType> = {
    'Alimentos': 'success',
    'Tecnologia': 'primary',
    'Hogar': 'warning',
    'Oficina': 'danger',
  };
}
