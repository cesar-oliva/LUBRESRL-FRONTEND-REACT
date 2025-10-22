import { TaxConditionType } from '@features/suppliers/types/tax_condition_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useTaxConditionApi = () => {
  const axios = createAxiosInstance();

  const fetchTaxConditionsList = async (): Promise<TaxConditionType[]> => {
    const response = await axios.get<TaxConditionType[]>('/supply/tax-condition/');
    return response.data;
  };

  return { fetchTaxConditionsList };
};

