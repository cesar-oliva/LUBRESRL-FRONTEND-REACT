import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '@services/auth_service';
import { useEffect, useState } from 'react';

export default function ProtectedLayout() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const access = AuthService.getAccessToken();

      if (access) {
        setIsAuthenticated(true);
        setCheckingAuth(false);
        return;
      }

      // Intentar refrescar el token
      try {
        const tenant = window.location.hostname.split('.')[0]; // extrae tenant del subdominio
        await AuthService.refreshToken(tenant);
        setIsAuthenticated(true);
      } catch (error) {
        AuthService.logout(); // elimina todo si falla
        setIsAuthenticated(false);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkToken();
  }, []);

  if (checkingAuth) return <div>Cargando...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
