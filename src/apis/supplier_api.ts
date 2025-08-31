import { SupplierType } from "types/supplier_type";
import useTenant from "@hooks/use_tenant_hook";
import createAxiosInstance from "@services/axios_instance_service";

export const fetchSuppliers = async () => {
  const axiosInstance = createAxiosInstance(); // ya tiene tenant + token
  const response = await axiosInstance.get("/supply/suppliers/");

  return response.data;
};

export const createSupplier = async (data: SupplierTypes) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.post("/supply/suppliers/", data);
  console.log(data)
  return response.data;
};

export const useSupplierApi = () => {
  return {
    fetchSuppliers,
    createSupplier,
  };
};

