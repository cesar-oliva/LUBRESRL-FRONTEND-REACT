import { SupplierType } from 'types/supplier_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchSuppliersList = async () => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get('/supply/suppliers/');
  return response.data;
};

export const createSupplier = async (data: Partial<SupplierType>) => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.post('/supply/suppliers/', data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      console.error('Validation errors:', error.response.data);
      throw new Error(JSON.stringify(error.response.data));
    }
    throw error;
  }
};

export const updateSupplier = async (
  cuit: string,
  data: Partial<SupplierType>
) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.put(`/supply/suppliers/${cuit}/`, data);
  return response.data;
};

export const deleteSupplier = async (cuit: string) => {
  const axiosInstance = createAxiosInstance();
  console.log('Deleting supplier with CUIT:', cuit);
  const response = await axiosInstance.delete(`/supply/suppliers/${cuit}/`);
  return response.data;
};

export const useSupplierApi = () => {
  return {
    fetchSuppliersList,
    createSupplier,
    updateSupplier,
    deleteSupplier,
  };
};
