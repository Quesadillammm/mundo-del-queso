import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Stack, Typography } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import Logo from "../components/Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function NotFound() {
  const { user } = useAuth();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        px: 3,
        py: 8,
        background:
          "radial-gradient(70% 60% at 50% 0%, rgba(199,154,75,0.16) 0%, transparent 62%), #F7F1E6",
      }}
    >
      <Box
        component="img"
        src="/images/bodega.jpg"
        alt=""
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.08,
        }}
      />
      <Stack
        alignItems="center"
        textAlign="center"
        spacing={2.5}
        sx={{ position: "relative", maxWidth: 560 }}
      >
        <Logo size={46} />
        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
            fontSize: { xs: "5rem", md: "7rem" },
            fontWeight: 600,
            lineHeight: 0.9,
            color: "primary.main",
          }}
        >
          404
        </Typography>
        <Typography variant="h4" sx={{ fontSize: { xs: "1.8rem", md: "2.1rem" } }}>
          Esta tabla se ha quedado vacía
        </Typography>
        <Typography sx={{ color: "text.secondary", maxWidth: 440 }}>
          La página que buscas no existe o ha cambiado de sitio. Vuelve al inicio y
          sigue descubriendo quesos con calma.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} sx={{ pt: 1 }}>
          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            size="large"
            startIcon={<HomeRoundedIcon />}
          >
            Volver al inicio
          </Button>
          {user && (
            <Button
              component={RouterLink}
              to={user.role === "admin" ? "/admin" : "/panel"}
              variant="outlined"
              size="large"
              startIcon={<DashboardRoundedIcon />}
            >
              Ir a mi panel
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
