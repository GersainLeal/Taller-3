import { Order } from '../../modules/orders/interfaces/orders.interface';

export const ORDERS: Order[] = [
  { id: 1, 
    customer: 'D1', 
    total: 185000, 
    status: 'Pendiente' 
  },
  { id: 2, 
    customer: 'Distritodo', 
    total: 92000, 
    status: 'Procesando' 
  },
  { id: 3, 
    customer: 'Insumos del Valle', 
    total: 430000, 
    status: 'Entregado' 
  },
  { id: 4, 
    customer: 'UCEVA', 
    total: 126500, 
    status: 'Cancelado' 
  },
  { id: 5, 
    customer: 'Ara', 
    total: 78000, 
    status: 'Entregado' 
  },
];
