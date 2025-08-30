import { TaxConditionType } from "types/document_type";
import useTenant from "@hooks/use_tenant_hook";
import createAxiosInstance from "@services/axios_instance_service";

export const useTaxConditionApi = () => {
  const tenant = useTenant();
  const axios = createAxiosInstance(tenant!);

  const fetchTaxConditions = async (): Promise<DocumentTypes[]> => {
    const response = await axios.get("/supply/tax-condition/");
    return response.data;
  };

  return { fetchTaxConditions };
};


