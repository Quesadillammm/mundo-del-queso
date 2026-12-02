import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import RoomRoundedIcon from "@mui/icons-material/RoomRounded";
import LocalPhoneRoundedIcon from "@mui/icons-material/LocalPhoneRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import Logo from "../Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const explore = [
  { label: "Variedades", href: "#variedades" },
  { label: "La tabla perfecta", href: "#tablas" },
  { label: "Accesorios", href: "#accesorios" },
  { label: "Maridajes", href: "#maridajes" },
];

export default function Footer() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: "#241610", color: "rgba(255,246,230,0.72)", pt: { xs: 8, md: 10 }, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Logo light size={44} />
            <Typography sx={{ mt: 2.4, fontSize: "0.9rem", maxWidth: 320, lineHeight: 1.8 }}>
              Quesos artesanales seleccionados en su punto exacto de maduración.
              Una casa abierta a quienes creen que comer bien es una forma de
              cuidar a los demás.
            </Typography>
            <Typography
              sx={{
                mt: 2.5,
                fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                fontStyle: "italic",
                color: "secondary.light",
                fontSize: "1.1rem",
              }}
            >
              “Del pastor a tu mesa.”
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography
              variant="overline"
              sx={{ color: "#FFF6E6", display: "block", mb: 2 }}
            >
              Explorar
            </Typography>
            <Stack spacing={1.2}>
              {explore.map((item) => (
                <Box
                  key={item.href}
                  component="a"
                  href={item.href}
                  sx={{
                    color: "inherit",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    transition: "color .2s ease",
                    "&:hover": { color: "secondary.light" },
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography
              variant="overline"
              sx={{ color: "#FFF6E6", display: "block", mb: 2 }}
            >
              Tu cuenta
            </Typography>
            <Stack spacing={1.2}>
              {user ? (
                <>
                  <Box
                    component={RouterLink}
                    to={user.role === "admin" ? "/admin" : "/panel"}
                    sx={linkSx}
                  >
                    Mi panel
                  </Box>
                  <Box component={RouterLink} to="/panel/perfil" sx={linkSx}>
                    Mi perfil
                  </Box>
                </>
              ) : (
                <>
                  <Box component={RouterLink} to="/login" sx={linkSx}>
                    Iniciar sesión
                  </Box>
                  <Box component={RouterLink} to="/registro" sx={linkSx}>
                    Crear cuenta
                  </Box>
                </>
              )}
              <Box
                component="button"
                onClick={() => navigate("/login")}
                sx={{
                  ...linkSx,
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  p: 0,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Atención al cliente
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography
              variant="overline"
              sx={{ color: "#FFF6E6", display: "block", mb: 2 }}
            >
              Visítanos
            </Typography>
            <Stack spacing={1.6}>
              <Stack direction="row" spacing={1.2} alignItems="flex-start">
                <RoomRoundedIcon sx={{ fontSize: 18, color: "secondary.main", mt: 0.2 }} />
                <Typography sx={{ fontSize: "0.88rem" }}>
                  Calle del Queso 12
                  <br />
                  28004 Madrid, España
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <LocalPhoneRoundedIcon sx={{ fontSize: 18, color: "secondary.main" }} />
                <Box component="a" href="tel:+34910000000" sx={linkSx}>
                  +34 910 000 000
                </Box>
              </Stack>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <MailOutlineRoundedIcon sx={{ fontSize: 18, color: "secondary.main" }} />
                <Box component="a" href="mailto:hola@mundodelqueso.com" sx={linkSx}>
                  hola@mundodelqueso.com
                </Box>
              </Stack>
              <Typography sx={{ fontSize: "0.8rem", color: "rgba(255,246,230,0.5)" }}>
                Mar – Sáb · 10:00 a 20:00
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 5, borderColor: "rgba(255,246,230,0.12)" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "center" }}
          spacing={1.5}
        >
          <Typography sx={{ fontSize: "0.78rem", color: "rgba(255,246,230,0.45)" }}>
            © {new Date().getFullYear()} El Mundo del Queso. Todos los derechos reservados.
          </Typography>
          <Typography sx={{ fontSize: "0.78rem", color: "rgba(255,246,230,0.45)" }}>
            Quesos con denominación de origen · Hecho con mimo en España
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

const linkSx = {
  color: "inherit",
  textDecoration: "none",
  fontSize: "0.9rem",
  transition: "color .2s ease",
  "&:hover": { color: "secondary.light" },
};
