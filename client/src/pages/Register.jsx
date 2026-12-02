import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import AlternateEmailRoundedIcon from "@mui/icons-material/AlternateEmailRounded";
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AuthLayout from "../components/layout/AuthLayout.jsx";
import PasswordField from "../components/ui/PasswordField.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiError } from "../api/http.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/;

function strengthOf(password) {
  let score = 0;
  if (password.length >= 8) score += 30;
  if (password.length >= 12) score += 15;
  if (/[A-Z]/.test(password)) score += 15;
  if (/\d/.test(password)) score += 20;
  if (/[^A-Za-z0-9]/.test(password)) score += 20;
  return Math.min(100, score);
}

const strengthMeta = [
  { min: 0, label: "Muy débil", color: "#A93A2E" },
  { min: 40, label: "Débil", color: "#C08A2E" },
  { min: 60, label: "Aceptable", color: "#9B7220" },
  { min: 80, label: "Fuerte", color: "#5C7A4A" },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    city: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const strength = strengthOf(form.password);
  const meta = [...strengthMeta].reverse().find((item) => strength >= item.min);

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Escribe tu nombre completo";
    if (!emailRegex.test(form.email.trim())) next.email = "Introduce un correo válido";
    if (!passwordRegex.test(form.password)) {
      next.password = "Mínimo 8 caracteres, con al menos una letra y un número";
    }
    if (form.confirm !== form.password) next.confirm = "Las contraseñas no coinciden";
    if (!form.terms) next.terms = "Debes aceptar las condiciones para continuar";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setServerError("");
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        city: form.city.trim(),
      });
      navigate("/panel", { replace: true });
    } catch (error) {
      const parsed = apiError(error, "No se pudo crear la cuenta");
      setServerError(parsed.message);
      setErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      image="/images/bodega.jpg"
      quote="Cada rueda guarda una historia. La tuya empieza en esta mesa."
      author="El Mundo del Queso · Bodega de Guadarrama"
      caption="Tus datos se almacenan de forma segura y nunca se comparten con terceros."
    >
      <Typography variant="overline" sx={{ color: "secondary.dark" }}>
        Únete a la casa
      </Typography>
      <Typography variant="h2" sx={{ fontSize: "2.6rem", mt: 1, mb: 1 }}>
        Crea tu cuenta
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3.2 }}>
        Accede al catálogo completo, diseña tablas a tu medida y recibe tu selección
        en casa.
      </Typography>

      {serverError && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: 3 }}>
          {serverError}
        </Alert>
      )}

      <Box component="form" onSubmit={submit} noValidate>
        <Stack spacing={2}>
          <TextField
            label="Nombre y apellidos"
            fullWidth
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            error={Boolean(errors.name)}
            helperText={errors.name}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineRoundedIcon sx={{ fontSize: 19, color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
          />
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
          <TextField
            label="Ciudad (opcional)"
            fullWidth
            autoComplete="address-level2"
            value={form.city}
            onChange={update("city")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationCityRoundedIcon sx={{ fontSize: 19, color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
          />
          <Box>
            <PasswordField
              label="Contraseña"
              value={form.password}
              onChange={update("password")}
              error={errors.password}
              helperText={errors.password}
              autoComplete="new-password"
            />
            {form.password && (
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mt: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={strength}
                  sx={{
                    flexGrow: 1,
                    height: 6,
                    borderRadius: 999,
                    bgcolor: "#EFE4D2",
                    "& .MuiLinearProgress-bar": { bgcolor: meta.color },
                  }}
                />
                <Typography variant="caption" sx={{ color: meta.color, fontWeight: 700 }}>
                  {meta.label}
                </Typography>
              </Stack>
            )}
          </Box>
          <PasswordField
            label="Repite la contraseña"
            value={form.confirm}
            onChange={update("confirm")}
            error={errors.confirm}
            helperText={errors.confirm}
            autoComplete="new-password"
          />

          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.terms}
                  onChange={update("terms")}
                  size="small"
                  color="primary"
                />
              }
              label={
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Acepto los términos de uso y la política de privacidad.
                </Typography>
              }
            />
            {errors.terms && (
              <Typography variant="caption" sx={{ color: "error.main", display: "block" }}>
                {errors.terms}
              </Typography>
            )}
          </Box>

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            endIcon={<ArrowForwardRoundedIcon />}
          >
            {loading ? "Creando cuenta…" : "Crear mi cuenta"}
          </Button>
        </Stack>
      </Box>

      <Typography sx={{ mt: 2.5, color: "text.secondary", fontSize: "0.9rem" }}>
        ¿Ya tienes cuenta?{" "}
        <Box
          component={RouterLink}
          to="/login"
          sx={{ color: "primary.main", fontWeight: 800, textDecoration: "none" }}
        >
          Iniciar sesión
        </Box>
      </Typography>
    </AuthLayout>
  );
}
