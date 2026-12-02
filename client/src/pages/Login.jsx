import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AlternateEmailRoundedIcon from "@mui/icons-material/AlternateEmailRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import PasswordField from "../components/ui/PasswordField.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiError } from "../api/http.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const demoAccounts = [
  {
    role: "Administrador",
    email: "admin@mundodelqueso.com",
    password: "Admin123!",
    icon: <AdminPanelSettingsRoundedIcon fontSize="small" />,
  },
  {
    role: "Cliente",
    email: "demo@mundodelqueso.com",
    password: "Usuario123!",
    icon: <PersonOutlineRoundedIcon fontSize="small" />,
  },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!emailRegex.test(form.email.trim())) next.email = "Introduce un correo válido";
    if (!form.password) next.password = "Introduce tu contraseña";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setServerError("");
    try {
      const user = await login(form.email.trim(), form.password);
      navigate(user.role === "admin" ? "/admin" : "/panel", { replace: true });
    } catch (error) {
      const parsed = apiError(error, "No se pudo iniciar sesión");
      setServerError(parsed.message);
      setErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      image="/images/hero.jpg"
      quote="El queso es la forma más elegante de guardar el tiempo."
      author="Elena Quesera · Maestra quesera"
      caption="Al iniciar sesión aceptas nuestra política de privacidad y el uso responsable de tus datos."
    >
      <Typography variant="overline" sx={{ color: "secondary.dark" }}>
        Tu cuenta
      </Typography>
      <Typography variant="h2" sx={{ fontSize: "2.7rem", mt: 1, mb: 1 }}>
        Bienvenido de nuevo
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3.5 }}>
        Accede para descubrir tu selección, gestionar tus tablas y seguir tus pedidos.
      </Typography>

      {serverError && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: 3 }}>
          {serverError}
        </Alert>
      )}

      <Box component="form" onSubmit={submit} noValidate>
        <Stack spacing={2.2}>
          <TextField
            label="Correo electrónico"
            type="email"
            fullWidth
            autoComplete="email"
            placeholder="tu@correo.com"
            value={form.email}
            onChange={update("email")}
            error={Boolean(errors.email)}
            helperText={errors.email}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AlternateEmailRoundedIcon sx={{ fontSize: 19, color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
          />
          <PasswordField
            value={form.password}
            onChange={update("password")}
            error={errors.password}
            helperText={errors.password}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ mt: 0.5 }}
          >
            {loading ? "Entrando…" : "Iniciar sesión"}
          </Button>
        </Stack>
      </Box>

      <Typography sx={{ mt: 2.5, color: "text.secondary", fontSize: "0.9rem" }}>
        ¿Aún no tienes cuenta?{" "}
        <Box
          component={RouterLink}
          to="/registro"
          sx={{ color: "primary.main", fontWeight: 800, textDecoration: "none" }}
        >
          Crear una cuenta gratis
        </Box>
      </Typography>

      <Divider sx={{ my: 3 }}>
        <Typography variant="caption" sx={{ color: "text.secondary", px: 1 }}>
          ACCESO DE DEMOSTRACIÓN
        </Typography>
      </Divider>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
        {demoAccounts.map((account) => (
          <Box
            key={account.role}
            role="button"
            tabIndex={0}
            onClick={() => {
              setForm({ email: account.email, password: account.password });
              setErrors({});
              setServerError("");
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setForm({ email: account.email, password: account.password });
              }
            }}
            sx={{
              flex: 1,
              p: 1.8,
              borderRadius: 3,
              border: "1px dashed",
              borderColor: "divider",
              bgcolor: "rgba(255,253,247,0.7)",
              cursor: "pointer",
              transition: "all .2s ease",
              "&:hover": { borderColor: "secondary.main", bgcolor: "#FBF3E4" },
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "primary.main" }}>
              {account.icon}
              <Typography sx={{ fontWeight: 800, fontSize: "0.82rem" }}>
                {account.role}
              </Typography>
            </Stack>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mt: 0.6 }}>
              {account.email}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "0.68rem" }}>
              Pulsa para rellenar
            </Typography>
          </Box>
        ))}
      </Stack>
    </AuthLayout>
  );
}
