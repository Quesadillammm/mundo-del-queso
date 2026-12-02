import { Box, Button, Container, Stack, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function CtaFinal() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <Box
      sx={{
        position: "relative",
        bgcolor: "primary.main",
        color: "#FFF6E6",
        py: { xs: 10, md: 13 },
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          border: "1px solid rgba(255,246,230,0.12)",
          top: -220,
          right: -120,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: 340,
          height: 340,
          borderRadius: "50%",
          bgcolor: "rgba(199,154,75,0.14)",
          bottom: -160,
          left: -80,
        }}
      />
      <Container maxWidth="md" sx={{ position: "relative", textAlign: "center" }}>
        <Typography variant="overline" sx={{ color: "secondary.light" }}>
          Empieza tu ritual
        </Typography>
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: "2.6rem", md: "3.8rem" }, mt: 1.5, color: "#FFF8EC" }}
        >
          Tu próxima tabla empieza{" "}
          <Box component="span" sx={{ fontStyle: "italic", color: "#E3C27E" }}>
            aquí.
          </Box>
        </Typography>
        <Typography
          sx={{
            mt: 2,
            color: "rgba(255,246,230,0.75)",
            maxWidth: 560,
            mx: "auto",
            fontSize: "1.02rem",
          }}
        >
          Crea tu cuenta gratis y accede al catálogo completo, diseña tablas a tu
          medida y recibe tu selección en casa.
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          justifyContent="center"
          sx={{ mt: 4.5 }}
        >
          <Button
            size="large"
            variant="contained"
            color="secondary"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => navigate(user ? (user.role === "admin" ? "/admin" : "/panel") : "/registro")}
            sx={{ color: "secondary.contrastText" }}
          >
            {user ? "Ir a mi panel" : "Crear mi cuenta"}
          </Button>
          {!user && (
            <Button
              size="large"
              variant="outlined"
              onClick={() => navigate("/login")}
              sx={{
                color: "#FFF6E6",
                borderColor: "rgba(255,246,230,0.4)",
                "&:hover": { borderColor: "#FFF6E6", bgcolor: "rgba(255,246,230,0.06)" },
              }}
            >
              Ya tengo cuenta
            </Button>
          )}
        </Stack>
        <Typography variant="caption" sx={{ display: "block", mt: 3, color: "rgba(255,246,230,0.55)" }}>
          Sin permanencia · Envío gratuito a partir de $250.000
        </Typography>
      </Container>
    </Box>
  );
}
