import { TaxPayerType } from 'types/supply/tax_payer_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useTaxPayerApi = () => {
  const axios = createAxiosInstance();

  const fetchTaxPayersList = async (): Promise<TaxPayerType[]> => {
    const response = await axios.get('/supply/tax-payer');
    return response.data;
  };

  return { fetchTaxPayersList };
};
