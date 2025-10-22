import { TownType } from '@features/common/types/town_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchTownsList = async (): Promise<TownType[]> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<TownType[]>('/common/towns/');
  return response.data;
};

export const useTownApi = () => {
  return {
    fetchTownsList ,
  };
};


