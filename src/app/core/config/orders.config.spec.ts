import { ORDERS } from './orders.config';

describe('ORDERS config', () => {
  it('debería estar definido', () => {
    expect(ORDERS).toBeTruthy();
  });

  it('debería tener ordenes con estructura válida', () => {
    expect(ORDERS.length).toBeGreaterThan(0);
    ORDERS.forEach((order) => {
      expect(typeof order.id).toBe('number');
      expect(typeof order.customer).toBe('string');
      expect(typeof order.total).toBe('number');
      expect(['Pendiente', 'Procesando', 'Entregado', 'Cancelado']).toContain(order.status);
    });
  });
});
