import { getTenantFromHost } from '@hooks/use_tenant_hook';

const isDev = import.meta.env.DEV;

export const getDefaultAxiosConfig = (tenant?: string) => {
  const tenantResolved = tenant ?? getTenantFromHost();

  const baseURL = isDev
    ? 'http://192.168.1.13:9000/api'
    : tenantResolved
      ? `http://sarha-api.${tenantResolved}.local/api`
      : '/api';

  const token = localStorage.getItem('access_token');

  return {
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };
};