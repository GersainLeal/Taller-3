import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';
import { SUPPLIERS } from '../../../../core/config/suppliers.config';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { TableSuppliersComponent } from '../../components/table-suppliers/table-suppliers.component';
import { SuppliersService } from '../../services/suppliers.service';
import { ListSuppliersComponent } from './list-suppliers.component';

describe('ListSuppliersComponent', () => {
  let component: ListSuppliersComponent;
  let fixture: ComponentFixture<ListSuppliersComponent>;
  let suppliersService: SuppliersService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListSuppliersComponent, TableSuppliersComponent, BadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSuppliersComponent);
    component = fixture.componentInstance;
    suppliersService = TestBed.inject(SuppliersService);
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería llamar a getAllSuppliers al iniciar', () => {
    const spyGetAllSuppliers = jest.spyOn(suppliersService, 'getAllSuppliers').mockReturnValue(of(SUPPLIERS));
    fixture.detectChanges();
    expect(spyGetAllSuppliers).toHaveBeenCalled();
  });

  it('debería asignar los proveedores recibidos del servicio', () => {
    jest.spyOn(suppliersService, 'getAllSuppliers').mockReturnValue(of(SUPPLIERS));
    fixture.detectChanges();
    expect(component.suppliers).toEqual(SUPPLIERS);
  });

  it('debería pasar los proveedores al componente table-suppliers', () => {
    jest.spyOn(suppliersService, 'getAllSuppliers').mockReturnValue(of(SUPPLIERS));
    fixture.detectChanges();
    const tableComponent = fixture.debugElement
      .query(By.directive(TableSuppliersComponent))
      .componentInstance;
    expect(tableComponent.suppliers).toEqual(SUPPLIERS);
  });

  it('debería manejar el error cuando falla getAllSuppliers', () => {
    component.suppliers = [];
    const errorResponse = new Error('Error al cargar proveedores');

    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(suppliersService, 'getAllSuppliers').mockReturnValue(throwError(() => errorResponse));

    fixture.detectChanges();

    expect(suppliersService.getAllSuppliers).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(errorResponse);
    expect(component.suppliers.length).toBe(0);
  });
});
