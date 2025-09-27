import { StreetType } from 'types/street_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useStreetTypeApi = () => {
  const axios = createAxiosInstance();

  const fetchStreetTypesList = async (): Promise<StreetType[]> => {
    const response = await axios.get('/setting/street-options/');
    return response.data;
  };

  return { fetchStreetTypesList };
};

