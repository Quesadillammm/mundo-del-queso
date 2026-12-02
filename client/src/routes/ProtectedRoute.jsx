import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";
import Logo from "../components/Logo.jsx";

export function FullScreenLoader({ label = "Preparando la quesería…" }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        bgcolor: "background.default",
        px: 3,
      }}
    >
      <Stack alignItems="center" spacing={2.5}>
        <Logo size={48} />
        <CircularProgress size={28} thickness={4.2} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {label}
        </Typography>
      </Stack>
    </Box>
  );
}

export default function ProtectedRoute({ role }) {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) return <FullScreenLoader label="Recuperando tu sesión…" />;

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (role && user.role !== role) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/panel"} replace />;
  }

  return <Outlet />;
}
