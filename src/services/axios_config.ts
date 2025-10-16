export const getDefaultAxiosConfig = (tenant?: string) => {
  const port = import.meta.env.VITE_PORT;

  const baseURL =
    tenant && import.meta.env.DEV
      ? `http://${tenant}.local:9000/api`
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
