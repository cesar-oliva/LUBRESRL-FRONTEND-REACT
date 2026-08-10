import { useState, useEffect } from 'react';
import AuthService from '@features/auths/services/auth_service';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const check = async () => {
      const token = AuthService.getAccessToken();
      const refresh = AuthService.getRefreshToken();

      if (!token && !refresh) {
        setIsAuthenticated(false);
        return;
      }

      try {
        if (token) {
          await AuthService.validateToken(token);
          setIsAuthenticated(true);
        } else {
          await AuthService.refreshToken();
          setIsAuthenticated(true);
        }
      } catch {
        try {
          if (refresh) {
            await AuthService.refreshToken();
            setIsAuthenticated(true);
            return;
          }
        } catch {
          /* fallthrough */
        }
        AuthService.logout();
        setIsAuthenticated(false);
      }
    };

    check();
  }, []);

  return { isAuthenticated };
}
