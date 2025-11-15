import { PaymentType } from '@features/payments/types/payment_type';
import createAxiosInstance from '@services/axios_instance_service';

/** ─────────────────────────── CRUD Pagos ─────────────────────────── */
export const fetchPaymentsList = async (): Promise<PaymentType[]> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<PaymentType[]>('/supply/payments/');
  return response.data;
};

export const createPayment = async (
  data: PaymentType
): Promise<PaymentType> => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.post<PaymentType>('/supply/payments/', data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      console.error('Validation errors:', error.response.data);
      throw new Error(JSON.stringify(error.response.data));
    }
    throw error;
  }
};

export const updatePayment = async (
  id: number, 
  data: PaymentType
): Promise<PaymentType> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.put<PaymentType>(
    `/supply/payments/${id}/`, 
    data
  );
  return response.data;
};

export const deletePayment = async (id: number) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.delete(`/supply/payments/${id}/`);
  return response.data;
};

/** ─────────────────────────── Paginations ─────────────────────────── */
export const fetchPaginatedPayments = async ({
  limit,
  offset,
  search,
  ordering,
}: {
  limit: number;
  offset: number;
  search?: string;
  ordering?: string;
}) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get('/supply/payments/', {
    params: {
      limit,
      offset,
      search,
      ordering,
    },
  });

  return {
    results: response.data.results,
    total: parseInt(response.headers['x-total-count'], 10),
  };
};

/** ─────────────────────────── Hook personalizado ─────────────────────────── */
export const usePaymentApi = () => {
  return {
    fetchPaymentsList,
    fetchPaginatedPayments,
    createPayment,
    updatePayment,
    deletePayment,
  };
};
