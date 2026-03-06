export interface Supplier {
  id: number;
  name: string;
  city: string;
  phone: string;
  category: SupplierCategory;
}

export type SupplierCategory = 'Alimentos' | 'Tecnologia' | 'Hogar' | 'Oficina';
