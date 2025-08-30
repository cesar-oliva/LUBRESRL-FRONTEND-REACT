import axios from "axios";
import getApiBaseUrl from "@services/index_service";
import getApiBaseUrl from '@services/index_service';
import useTenant from "@hooks/use_tenant_hook";

const createAxiosInstance = () => {
  const tenant = useTenant();

  const instance = axios.create({
    baseURL: tenant ? getApiBaseUrl(tenant) : "", 
    headers: {
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("access_token");

      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response?.status === 401) {
        localStorage.removeItem("accessToken");
        window.location.href = "/login"; // o usá React Router navigate
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export default createAxiosInstance;