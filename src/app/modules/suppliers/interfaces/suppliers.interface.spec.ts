import { SupplierCategory } from './suppliers.interface';

describe('suppliers.interface', () => {
  it('debería permitir crear un proveedor con una categoria válida', () => {
    const category: SupplierCategory = 'Alimentos';
    const supplier = {
      id: 11,
      name: 'Proveedor Test',
      city: 'Cali',
      phone: '3000000000',
      category,
    };

    expect(supplier.id).toBe(11);
    expect(supplier.category).toBe('Alimentos');
  });
});
