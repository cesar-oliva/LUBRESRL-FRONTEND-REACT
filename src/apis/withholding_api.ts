import { WithholdingType } from "types/withholding_type";
import useTenant from "@hooks/use_tenant_hook";
import createAxiosInstance from "@services/axios_instance_service";

export const fetchWithholdings = async () => {
  const axiosInstance = createAxiosInstance(); 
  const response = await axiosInstance.get("/supply/withholdings/");

  return response.data;
};

export const createWithholding = async (data: WithholdingTypes) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.post("/supply/withholdings/", data);
  return response.data;
};

export const useWithholdingApi = () => {
  return {
    fetchWithholdings,
    createWithholding,
  };
};