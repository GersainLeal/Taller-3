import { SUPPLIERS } from './suppliers.config';

describe('SUPPLIERS config', () => {
  it('debería estar definido', () => {
    expect(SUPPLIERS).toBeTruthy();
  });

  it('debería tener proveedores con estructura válida', () => {
    expect(SUPPLIERS.length).toBeGreaterThan(0);
    SUPPLIERS.forEach((supplier) => {
      expect(typeof supplier.id).toBe('number');
      expect(typeof supplier.name).toBe('string');
      expect(typeof supplier.city).toBe('string');
      expect(typeof supplier.phone).toBe('string');
      expect(['Alimentos', 'Tecnologia', 'Hogar', 'Oficina']).toContain(supplier.category);
    });
  });
});
