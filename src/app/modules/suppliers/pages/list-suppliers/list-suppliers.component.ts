import { Component, OnInit, inject } from '@angular/core';
import { Supplier } from '../../interfaces/suppliers.interface';
import { SuppliersService } from '../../services/suppliers.service';

@Component({
  selector: 'app-list-suppliers',
  template: `<app-table-suppliers [suppliers]="suppliers"></app-table-suppliers>`,
  standalone: false,
})
export class ListSuppliersComponent implements OnInit {
  suppliers: Supplier[] = [];
  private suppliersService = inject(SuppliersService);

  ngOnInit(): void {
    this.suppliersService.getAllSuppliers().subscribe({
      next: (suppliers) => this.suppliers = suppliers,
      error: (error) => console.error(error),
    });
  }
}
