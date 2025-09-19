import { ReceiptType } from '@features/payments/types/receipt_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useReceiptTypeApi = () => {
  const axios = createAxiosInstance();

  const fetchReceiptTypesList = async (): Promise<ReceiptType[]> => {
    const response = await axios.get('/supply/receipt-types/');
    return response.data;
  };

  return { fetchReceiptTypesList };
};
