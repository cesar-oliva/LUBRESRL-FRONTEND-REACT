export const getDefaultAxiosConfig = (tenant?: string) => {

  const tenantDomain = import.meta.env.VITE_TENANT_DOMAIN;
  const apiPort = import.meta.env.VITE_API_PORT;
  const name = import.meta.env.VITE_APP_NAME;

  const baseURL =
    tenant && import.meta.env.DEV
      ? `http://${name}.${tenant}.${tenantDomain}:${apiPort}/api`
      : import.meta.env.VITE_API_URL || '/api';

  const token = localStorage.getItem('access_token');

  return {
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };
};