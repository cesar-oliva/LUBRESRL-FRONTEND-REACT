import { WithholdingType } from '@features/suppliers/types';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchWithholdings = async (): Promise<WithholdingType[]> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<WithholdingType[]>('/supply/withholdings/');

  return response.data;
};

export const createWithholding = async (
  data: WithholdingType
): Promise<WithholdingType> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.post<WithholdingType>('/supply/withholdings/', data);
  return response.data;
};

export const useWithholdingApi = () => {
  return {
    fetchWithholdings,
    createWithholding,
  };
};
