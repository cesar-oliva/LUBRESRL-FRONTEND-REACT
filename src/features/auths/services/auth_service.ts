import createAxiosInstance from '@services/axios_instance_service';

const TOKEN_KEY = 'access_token';
const REFRESH_KEY = 'refresh_token';

// ───── Acceso a tokens ─────
export const getAccessToken = () => localStorage.getItem(TOKEN_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);

const saveTokens = (access: string, refresh: string) => {
  localStorage.setItem(TOKEN_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
};

const removeTokens = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

// ───── Renovación de token ─────
export const refreshToken = async () => {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error('No refresh token');

  const axios = createAxiosInstance();
  const response = await axios.post('token/refresh/', { refresh });
  const data = response.data;
  localStorage.setItem(TOKEN_KEY, data.access);

  if (data.refresh) {
    localStorage.setItem(REFRESH_KEY, data.refresh);
  }

  return data.access;
};

// ───── Validación de token ─────
export async function validateToken(token: string) {
  const axios = createAxiosInstance();
  await axios.post('token/verify/', { token });
}

// ───── Login ─────
export const login = async (username: string, password: string) => {
  console.log("ingrese al login")
  const axios = createAxiosInstance();
  const response = await axios.post('token/', { username, password });
  const data = response.data;
  saveTokens(data.access, data.refresh);
  console.log("guardo el token en localstorage")
  return data;
};

// ───── Logout ─────
export const logout = () => {
  removeTokens();
  console.log("elimine el token")
};

// ───── Export ─────
const AuthService = {
  login,
  logout,
  getAccessToken,
  getRefreshToken,
  refreshToken,
};

export default AuthService;

