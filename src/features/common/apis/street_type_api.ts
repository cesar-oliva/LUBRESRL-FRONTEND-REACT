import { StreetOptionsType } from '@features/common/types/street_options_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchStreetTypesList = async (): Promise<StreetOptionsType[]> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<StreetOptionsType[]>('/common/street-options/');
  return response.data;
};

export const useStreetTypeApi = () => {
  return {
    fetchStreetTypesList ,
  };
};

