import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { FullScreenLoader } from "./ProtectedRoute.jsx";

export default function PublicOnlyRoute() {
  const { user, initializing } = useAuth();

  if (initializing) return <FullScreenLoader label="Comprobando tu sesión…" />;

  if (user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/panel"} replace />;
  }

  return <Outlet />;
}
