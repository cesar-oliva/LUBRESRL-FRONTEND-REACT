import { AddressOptionsType } from 'types/common/address_options_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useAddressTypeApi = () => {
  const axios = createAxiosInstance();

  const fetchAddressTypesList = async (): Promise<AddressOptionsType[]> => {
    const response = await axios.get('/common/address-options/');

    return response.data;
  };

  return { fetchAddressTypesList };
};


