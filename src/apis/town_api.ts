import { TownTypes } from "types/town_type";
import useTenant from "@hooks/use_tenant_hook";
import createAxiosInstance from "@services/axios_instance_service";

export const useTownApi = () => {
  const tenant = useTenant();
  const axios = createAxiosInstance(tenant!);

  const fetchTownList = async (): Promise<TownTypes[]> => {
    const response = await axios.get("/setting/towns/");
    return response.data;
  };

  return { fetchTownList };
};