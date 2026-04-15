import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const auth = useContext(AuthContext);

  if (auth.loading) return <div className="p-6">Loading...</div>;
  if (!auth.isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}

