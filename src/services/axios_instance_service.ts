import axios, { AxiosInstance } from "axios";
import { getDefaultAxiosConfig } from "./axios_config";
import useTenant from "@hooks/use_tenant_hook";

const createAxiosInstance = (): AxiosInstance => {
  const tenant = useTenant();
  const instance = axios.create(getDefaultAxiosConfig(tenant));

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem("access_token");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

export default createAxiosInstance;
