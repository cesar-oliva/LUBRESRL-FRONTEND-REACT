import { IncomeTaxRegimenType } from '@features/suppliers/types/income_tax_regimen_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useTaxRegimenApi = () => {
  const axios = createAxiosInstance();

  const fetchTaxRegimensList = async (): Promise<IncomeTaxRegimenType[]> => {
    const response = await axios.get<IncomeTaxRegimenType[]>('/supply/tax-regimen');
    return response.data;
  };

  return { fetchTaxRegimensList };
};
