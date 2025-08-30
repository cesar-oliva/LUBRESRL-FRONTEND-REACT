import useTenant from '@hooks/use_tenant_hook';
import getApiBaseUrl from '@services/index_service';

const TOKEN_KEY = 'access_token';
const REFRESH_KEY = 'refresh_token';


export const login = async (username: string, password: string) => {

  const tenant = useTenant();
  const apiUrl = getApiBaseUrl(tenant) + '/token/';

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error('Credenciales inválidas');
  }

  const data = await response.json();
  localStorage.setItem(TOKEN_KEY, data.access);
  localStorage.setItem(REFRESH_KEY, data.refresh);
  return data;
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

export const getAccessToken = () => localStorage.getItem(TOKEN_KEY);

const AuthService = {
  login,
  logout,
  getAccessToken,
};

export default AuthService;