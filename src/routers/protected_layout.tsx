import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@features/auths/contexts/auth_context';

export default function ProtectedLayout() {
  const { loading, isAuthenticated } = useAuth();

  if (loading) return <div>Cargando...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
