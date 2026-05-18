import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children, requiredRole }) {
  const auth = useContext(AuthContext);

  if (auth.loading) return <div className="p-6 flex items-center justify-center min-h-screen">Loading...</div>;
  if (!auth.isAuthenticated) return <Navigate to="/login" replace />;

  if (requiredRole && auth.userRole !== requiredRole) {
    // If authenticated but wrong role, send them to their respective dashboards
    if (auth.userRole === "admin") return <Navigate to="/dashboard" replace />;
    if (auth.userRole === "student") return <Navigate to="/student/dashboard" replace />;
  }

  return children;
}

