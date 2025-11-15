import { createContext, useContext, useEffect, useState } from "react";
import AuthService from "@features/auths/services/auth_service";
import createAxiosInstance from "@services/axios_instance_service";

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
    const token = AuthService.getAccessToken();
    if (!token) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    try {
      console.log("Validando token...");
      await AuthService.validateToken(token); 
      setIsAuthenticated(true);
    } catch {
      AuthService.logout(); 
      setIsAuthenticated(false);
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
