const apiUrl = import.meta.env.VITE_API_URL?.trim();

if (!apiUrl) {
  throw new Error('VITE_API_URL no está configurada.');
}

export const getDefaultAxiosConfig = () => {
  const baseURL = apiUrl.replace(/\/+$/, '');

  const token = localStorage.getItem('access_token');

  return {
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };
};