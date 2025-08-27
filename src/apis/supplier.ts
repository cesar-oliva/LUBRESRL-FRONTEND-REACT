import SupplierTypes from "../features/suppliers/types/supplier";

export const fetchSuppliers = async (url: string): Promise<SupplierTypes[]> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Error al obtener proveedores");
  }
  const data = await response.json();
  return data;
};
