import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PublicRoute({ children }) {
  const { token, user, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (token && user?.role) {
    return (
      <Navigate to={user.role === "elder" ? "/elder" : "/caregiver"} replace />
    );
  }

  return children;
}

export default PublicRoute;
