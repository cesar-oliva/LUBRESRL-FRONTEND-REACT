import axios, { AxiosInstance, AxiosError } from 'axios';
import { getDefaultAxiosConfig } from './axios_config';
import { getTenantFromHost } from '@hooks/use_tenant_hook';


const createAxiosInstance = (): AxiosInstance => {
  const tenant = getTenantFromHost() ?? undefined;
  const instance = axios.create(getDefaultAxiosConfig(tenant));

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<any>) => {
      if (!error.response) {
        console.error('No se pudo conectar con el servidor.');
        return Promise.reject({
          code: 'NETWORK_ERROR',
          message: 'No se pudo conectar con el servidor.',
        });
      }

      const { status, data } = error.response;
      let normalizedError = {
        code: status,
        message: data?.message || 'Ha ocurrido un error.',
        details: data?.details || null,
      };

      switch (status) {
        case 400:
          console.warn('Error de validación:', data);
          break;
        case 401:
          localStorage.removeItem('access_token');
          window.location.href = '/login';
          break;
        case 403:
          normalizedError.message =
            'No tienes permisos para realizar esta acción.';
          break;
        case 404:
          normalizedError.message = 'Recurso no encontrado.';
          break;
        case 500:
          normalizedError.message = 'Error interno del servidor.';
          break;
        default:
          normalizedError.message = 'Error inesperado.';
      }

      return Promise.reject(normalizedError);
    }
  );

  return instance;
};

export default createAxiosInstance;
