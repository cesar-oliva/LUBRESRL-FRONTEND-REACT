import { TaxRegimenType } from '@features/suppliers/types/tax_regimen_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useTaxRegimenApi = () => {
  const axios = createAxiosInstance();

  const fetchTaxRegimensList = async (): Promise<TaxRegimenType[]> => {
    const response = await axios.get('/supply/tax-regimen');
    return response.data;
  };

  return { fetchTaxRegimensList };
};
