import getApiBaseUrl from '@services/index_service';

const TOKEN_KEY = 'access_token';
const REFRESH_KEY = 'refresh_token';

const getAccessToken = () => localStorage.getItem(TOKEN_KEY);
const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);

const saveTokens = (access: string, refresh: string) => {
  localStorage.setItem(TOKEN_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
};

const removeTokens = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

const refreshToken = async (tenant: string) => {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error('No refresh token');

  const apiUrl = getApiBaseUrl(tenant) + '/token/refresh/';
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  });

  if (!response.ok) throw new Error('Error al renovar token');

  const data = await response.json();
  localStorage.setItem(TOKEN_KEY, data.access);
  return data.access;
};

export const login = async (
  username: string,
  password: string,
  tenant: string
) => {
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
  saveTokens(data.access, data.refresh);
  return data;
};

export const logout = () => {
  removeTokens();
};

const AuthService = {
  login,
  logout,
  getAccessToken,
  getRefreshToken,
  refreshToken,
};

export default AuthService;
