import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const AuthRedirect = () => {
  const { isLoggedIn, isAdmin, loading } = useAuth();

  if (loading) return null;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return isAdmin
    ? <Navigate to="/dashboard" replace />
    : <Navigate to="/" replace />;
};

export default AuthRedirect;
