import { Supplier } from '../../modules/suppliers/interfaces/suppliers.interface';

/**
 * Listado de proveedores disponibles en el sistema.
 *
 * Esta constante simula una fuente de datos mock para pruebas,
 * desarrollo sin backend y ejercicios academicos.
 *
 * @type {Supplier[]}
 */
export const SUPPLIERS: Supplier[] = [
  { id: 1, 
    name: 'Andina Foods', 
    city: 'Cali', 
    phone: '3150001001', 
    category: 'Alimentos' 
  },
  { id: 2, 
    name: 'TecnoRed', 
    city: 'Bogota', 
    phone: '3150001002', 
    category: 'Tecnologia' 
  },
  { id: 3, 
    name: 'Hogar y Punto', 
    city: 'Tulua', 
    phone: '3150001003', 
    category: 'Hogar' 
  },
  { id: 4, 
    name: 'Office Plus', 
    city: 'Medellin', 
    phone: '3150001004', 
    category: 'Oficina' 
  },
  { id: 5, 
    name: 'AgroGlobal', 
    city: 'Palmira', 
    phone: '3150001005', 
    category: 'Alimentos' 
  },
];
