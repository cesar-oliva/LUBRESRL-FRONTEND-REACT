import { SupplierWithholdingType } from '@features/suppliers/types/supplier_withholding_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchSupplierWithholdingTypesList = async () => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get('/supply/supplier-withholdings/');
  return response.data;
};

export const createSupplierWithholdingType = async (
  data: SupplierWithholdingType
) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.post(
    '/supply/supplier-withholdings/',
    data
  );
  return response.data;
};

export const useSupplierWithholdingApi = () => {
  return {
    fetchSupplierWithholdingTypesList,
    createSupplierWithholdingType,
  };
};
