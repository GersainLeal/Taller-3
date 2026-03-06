import { Component, OnInit, inject } from '@angular/core';
import { Supplier } from '../../interfaces/suppliers.interface';
import { SuppliersService } from '../../services/suppliers.service';

/**
 * Componente contenedor de proveedores.
 *
 * Se utiliza para cargar y mostrar un listado de proveedores
 * usando el componente `TableSuppliersComponent`.
 */
@Component({
  selector: 'app-list-suppliers',
  template: `<app-table-suppliers [suppliers]="suppliers"></app-table-suppliers>`,
  standalone: false,
})
export class ListSuppliersComponent implements OnInit {
  /**
   * Listado de proveedores obtenidos desde el servicio.
   * @type {Supplier[]}
   */
  suppliers: Supplier[] = [];

  /**
   * Servicio para obtener proveedores.
   *
   * @remarks
   * Se inyecta utilizando la funcion `inject()` de Angular.
   */
  private suppliersService = inject(SuppliersService);

  /**
   * Inicializa el componente y carga los proveedores.
   */
  ngOnInit(): void {
    this.suppliersService.getAllSuppliers().subscribe({
      next: (suppliers) => this.suppliers = suppliers,
      error: (error) => console.error(error),
    });
  }
}
