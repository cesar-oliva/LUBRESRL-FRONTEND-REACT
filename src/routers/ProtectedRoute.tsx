import { Navigate } from "react-router-dom";

// Simulación de autenticación (reemplázalo con lógica real)
const isAuthenticated = () => {
  return localStorage.getItem("auth") === "true";
};

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }
  return children;
}