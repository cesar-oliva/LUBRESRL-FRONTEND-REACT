import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '@features/auths/services/auth_service';
import { useEffect, useState } from 'react';

export default function ProtectedLayout() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const access = AuthService.getAccessToken();
      console.log("accediendo al token")

      if (access) {
        setIsAuthenticated(true);
        setCheckingAuth(false);
        return;
      }

      // Intentar refrescar el token
      try {
        await AuthService.refreshToken();
        console.log("refresque token")
        setIsAuthenticated(true);
      } catch (error) {
        console.log("cerrando la cesion y eliminando token")
        AuthService.logout(); 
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
