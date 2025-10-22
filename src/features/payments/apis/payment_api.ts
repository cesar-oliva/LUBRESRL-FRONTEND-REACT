import { PaymentType } from '@features/payments/types/payment_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchPaymentsList = async () => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get('/supply/payments/');
  return response.data;
};

export const createPayment = async (data: Partial<PaymentType>) => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.post('/supply/payments/', data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      console.error('Validation errors:', error.response.data);
      throw new Error(JSON.stringify(error.response.data));
    }
    throw error;
  }
};

export const updatePayment = async (id: number, data: Partial<PaymentType>) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.put(`/supply/payments/${id}/`, data);
  return response.data;
};

export const deletePayment = async (id: number) => {
  const axiosInstance = createAxiosInstance();
  console.log('Deleting supplier with id:', id);
  const response = await axiosInstance.delete(`/supply/payments/${id}/`);
  return response.data;
};

export const usePaymentApi = () => {
  return {
    fetchPaymentsList,
    createPayment,
    updatePayment,
    deletePayment,
  };
};
