import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SUPPLIERS } from '../../../../core/config/suppliers.config';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { TableSuppliersComponent } from './table-suppliers.component';

describe('TableSuppliersComponent', () => {
  let component: TableSuppliersComponent;
  let fixture: ComponentFixture<TableSuppliersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableSuppliersComponent, BadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableSuppliersComponent);
    component = fixture.componentInstance;
    component.suppliers = SUPPLIERS;
    fixture.detectChanges();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería renderizar una tabla', () => {
    const table = fixture.debugElement.query(By.css('table'));
    expect(table).toBeTruthy();
  });

  it('debería renderizar una fila por cada proveedor', () => {
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(component.suppliers.length);
  });

  it('debería mostrar los datos del proveedor en cada columna', () => {
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    rows.forEach((row, index) => {
      const columns = row.queryAll(By.css('th, td'));
      const supplier = component.suppliers[index];

      expect(columns[0].nativeElement.textContent.trim()).toBe(String(supplier.id));
      expect(columns[1].nativeElement.textContent.trim()).toBe(supplier.name);
      expect(columns[2].nativeElement.textContent.trim()).toBe(supplier.city);
      expect(columns[3].nativeElement.textContent.trim()).toBe(supplier.phone);
      expect(columns[4].nativeElement.textContent.trim()).toBe(supplier.category);
    });
  });

  it('debería mapear cada categoria a su BadgeType correcto', () => {
    expect(component.categoryMap['Alimentos']).toBe('success');
    expect(component.categoryMap['Tecnologia']).toBe('primary');
    expect(component.categoryMap['Hogar']).toBe('warning');
    expect(component.categoryMap['Oficina']).toBe('danger');
  });
});
