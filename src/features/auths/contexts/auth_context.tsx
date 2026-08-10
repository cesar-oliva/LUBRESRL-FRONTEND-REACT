import { createContext, useContext, useEffect, useState } from "react";
import AuthService from "@features/auths/services/auth_service";

type AuthContextType = {
  isAuthenticated: boolean;
  loading: boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  loading: true,
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const accessToken = AuthService.getAccessToken();
      const refreshToken = AuthService.getRefreshToken();

      if (!accessToken && !refreshToken) {
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        if (accessToken) {
          await AuthService.validateToken(accessToken);
        } else {
          await AuthService.refreshToken();
        }
        setIsAuthenticated(true);
      } catch {
        if (refreshToken) {
          try {
            await AuthService.refreshToken();
            setIsAuthenticated(true);
          } catch {
            AuthService.logout();
            setIsAuthenticated(false);
          }
        } else {
          AuthService.logout();
          setIsAuthenticated(false);
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        logout: AuthService.logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
