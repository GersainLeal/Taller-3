import { OrderStatus } from './orders.interface';

describe('orders.interface', () => {
  it('debería permitir crear una orden con un estado válido', () => {
    const status: OrderStatus = 'Pendiente';
    const order = {
      id: 10,
      customer: 'Cliente Test',
      total: 120000,
      status,
    };

    expect(order.id).toBe(10);
    expect(order.status).toBe('Pendiente');
  });
});
