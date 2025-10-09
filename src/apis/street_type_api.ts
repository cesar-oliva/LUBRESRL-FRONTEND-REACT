import { StreetOptionsType } from 'types/common/street_options_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useStreetTypeApi = () => {
  const axios = createAxiosInstance();

  const fetchStreetTypesList = async (): Promise<StreetOptionsType[]> => {
    const response = await axios.get('/common/street-options/');
    return response.data;
  };

  return { fetchStreetTypesList };
};

