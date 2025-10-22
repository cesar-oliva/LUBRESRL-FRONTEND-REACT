import { AddressOptionsType } from '@features/common/types/address_options_type';
import createAxiosInstance from '@services/axios_instance_service';


export const fetchAddressTypesList = async (): Promise<AddressOptionsType[]> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<AddressOptionsType []>('/common/address-options/');
  return response.data;
};

export const useAddressTypeApi = () => {
  return {
    fetchAddressTypesList ,
  };
};






