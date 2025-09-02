import { TownType } from "types/town_type";
import createAxiosInstance from "@services/axios_instance_service";

export const useTownApi = () => {
  const axios = createAxiosInstance();
  const fetchTownList = async (): Promise<TownType[]> => {
    const response = await axios.get("/setting/towns/");
    return response.data;
  };

  return { fetchTownList };
};