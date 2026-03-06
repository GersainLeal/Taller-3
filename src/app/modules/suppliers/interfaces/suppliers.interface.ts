/**
 * Interfaz que representa un proveedor.
 */
export interface Supplier {
  /** Identificador unico del proveedor */
  id: number;

  /** Nombre del proveedor */
  name: string;

  /** Ciudad principal de operacion */
  city: string;

  /** Telefono de contacto */
  phone: string;

  /** Categoria del proveedor */
  category: SupplierCategory;
}

/**
 * Tipo de categorias permitidas para proveedores.
 */
export type SupplierCategory = 'Alimentos' | 'Tecnologia' | 'Hogar' | 'Oficina';
