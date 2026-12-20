import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import CartLoader from "./CartLoader.jsx";

// Front-end guard only. The server checks the role again on every protected request.
export default function RequireRole({ roles, fallback = "/", children }) {
  const { user, loading } = useAuth();
  if (loading) return <main className="wrap"><CartLoader label="Checking your account…" /></main>;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={fallback} replace />;
  return children;
}
