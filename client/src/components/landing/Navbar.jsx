import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import Logo from "../Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { label: "Variedades", href: "#variedades" },
  { label: "Tablas", href: "#tablas" },
  { label: "Accesorios", href: "#accesorios" },
  { label: "Maridajes", href: "#maridajes" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkText = scrolled;

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: scrolled ? "rgba(250,245,235,0.92)" : "transparent",
          backgroundImage: "none",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid" : "1px solid transparent",
          borderColor: "divider",
          color: darkText ? "text.primary" : "#FFF6E6",
          transition: "all .35s ease",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 78, justifyContent: "space-between" }}>
            <Box
              component={RouterLink}
              to="/"
              sx={{ textDecoration: "none", color: "inherit" }}
            >
              <Logo light={!darkText} size={42} />
            </Box>

            <Stack direction="row" spacing={3.5} sx={{ display: { xs: "none", md: "flex" } }}>
              {links.map((link) => (
                <Box
                  key={link.href}
                  component="a"
                  href={link.href}
                  sx={{
                    textDecoration: "none",
                    color: "inherit",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    opacity: 0.82,
                    position: "relative",
                    transition: "opacity .2s ease",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      bottom: -6,
                      width: 0,
                      height: 2,
                      bgcolor: "secondary.main",
                      transition: "width .25s ease",
                    },
                    "&:hover": { opacity: 1 },
                    "&:hover::after": { width: "100%" },
                  }}
                >
                  {link.label}
                </Box>
              ))}
            </Stack>

            <Stack direction="row" spacing={1.2} alignItems="center">
              {user ? (
                <Button
                  variant="contained"
                  onClick={() => navigate(user.role === "admin" ? "/admin" : "/panel")}
                  endIcon={<ArrowOutwardRoundedIcon />}
                  sx={{ display: { xs: "none", sm: "inline-flex" } }}
                >
                  Mi panel
                </Button>
              ) : (
                <>
                  <Button
                    color="inherit"
                    onClick={() => navigate("/login")}
                    sx={{ display: { xs: "none", sm: "inline-flex" } }}
                  >
                    Iniciar sesión
                  </Button>
                  <Button
                    variant="contained"
                    color={darkText ? "primary" : "secondary"}
                    onClick={() => navigate("/registro")}
                    sx={{
                      display: { xs: "none", sm: "inline-flex" },
                      color: darkText ? "primary.contrastText" : "secondary.contrastText",
                    }}
                  >
                    Crear cuenta
                  </Button>
                </>
              )}
              <IconButton
                onClick={() => setOpen(true)}
                sx={{ display: { md: "none" }, color: "inherit" }}
                aria-label="Abrir menú"
              >
                <MenuRoundedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 310, bgcolor: "#FBF5EA", p: 3 } } }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Logo size={38} />
          <IconButton onClick={() => setOpen(false)} aria-label="Cerrar menú">
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
        <Divider sx={{ mb: 2 }} />
        <Stack spacing={0.5}>
          {links.map((link) => (
            <Button
              key={link.href}
              href={link.href}
              color="inherit"
              onClick={() => setOpen(false)}
              sx={{ justifyContent: "flex-start", py: 1.2, fontSize: "1rem" }}
            >
              {link.label}
            </Button>
          ))}
        </Stack>
        <Divider sx={{ my: 2 }} />
        {user ? (
          <Button
            variant="contained"
            fullWidth
            onClick={() => {
              setOpen(false);
              navigate(user.role === "admin" ? "/admin" : "/panel");
            }}
          >
            Mi panel
          </Button>
        ) : (
          <Stack spacing={1.2}>
            <Button variant="contained" fullWidth onClick={() => { setOpen(false); navigate("/registro"); }}>
              Crear cuenta
            </Button>
            <Button variant="outlined" fullWidth onClick={() => { setOpen(false); navigate("/login"); }}>
              Iniciar sesión
            </Button>
          </Stack>
        )}
        <Box sx={{ mt: "auto", pt: 4 }}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Quesería artesanal · Desde 1987
          </Typography>
        </Box>
      </Drawer>
    </>
  );
}
