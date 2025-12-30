import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedAdminRoute({ children }) {
  const { isAdmin, loading } = useAuth();

  if (loading) return null;
  if (!isAdmin) return <Navigate to="/" replace />;

  return children;
}
