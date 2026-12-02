import { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import LockResetRoundedIcon from "@mui/icons-material/LockResetRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AlternateEmailRoundedIcon from "@mui/icons-material/AlternateEmailRounded";
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import { authApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import PasswordField from "../../components/ui/PasswordField.jsx";
import { dateShort, initials } from "../../utils/format.js";

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/;

const emptyPasswords = { currentPassword: "", newPassword: "", confirm: "" };

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const { notify } = useFeedback();

  const [profile, setProfile] = useState({ name: "", phone: "", city: "" });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileError, setProfileError] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState(emptyPasswords);
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordError, setPasswordError] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    setProfile({
      name: user?.name || "",
      phone: user?.phone || "",
      city: user?.city || "",
    });
  }, [user]);

  const updateProfileField = (field) => (event) => {
    setProfile((current) => ({ ...current, [field]: event.target.value }));
    setProfileErrors((current) => ({ ...current, [field]: undefined }));
  };

  const updatePasswordField = (field) => (event) => {
    setPasswords((current) => ({ ...current, [field]: event.target.value }));
    setPasswordErrors((current) => ({ ...current, [field]: undefined }));
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    const next = {};
    if (profile.name.trim().length < 2) next.name = "Indica tu nombre completo";
    if (profile.phone && profile.phone.trim().length < 6) {
      next.phone = "Introduce un teléfono válido";
    }
    setProfileErrors(next);
    if (Object.keys(next).length > 0) return;

    setSavingProfile(true);
    setProfileError("");
    try {
      const data = await authApi.updateProfile({
        name: profile.name.trim(),
        phone: profile.phone.trim(),
        city: profile.city.trim(),
      });
      updateUser(data.user);
      notify(data.message || "Perfil actualizado");
    } catch (error) {
      const parsed = apiError(error, "No se pudo actualizar el perfil");
      setProfileError(parsed.message);
      setProfileErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    const next = {};
    if (!passwords.currentPassword) next.currentPassword = "Introduce tu contraseña actual";
    if (!passwordRegex.test(passwords.newPassword)) {
      next.newPassword = "Mínimo 8 caracteres con letras y números";
    }
    if (passwords.confirm !== passwords.newPassword) {
      next.confirm = "Las contraseñas no coinciden";
    }
    setPasswordErrors(next);
    if (Object.keys(next).length > 0) return;

    setSavingPassword(true);
    setPasswordError("");
    try {
      const data = await authApi.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      notify(data.message || "Contraseña actualizada");
      setPasswords(emptyPasswords);
      setPasswordErrors({});
    } catch (error) {
      const parsed = apiError(error, "No se pudo cambiar la contraseña");
      setPasswordError(parsed.message);
      setPasswordErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Mi cuenta"
        title="Mi perfil"
        subtitle="Mantén tus datos al día para que tus pedidos lleguen sin contratiempos y protege tu cuenta."
      />

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ mb: 2.5 }}>
            <CardContent sx={{ p: { xs: 2.4, md: 3 } }}>
              <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 0.4 }}>
                <PersonRoundedIcon sx={{ color: "primary.main" }} />
                <Typography variant="h6">Datos personales</Typography>
              </Stack>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                El correo electrónico no se puede modificar desde tu cuenta.
              </Typography>

              {profileError && (
                <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                  {profileError}
                </Alert>
              )}

              <Box component="form" onSubmit={saveProfile} noValidate sx={{ mt: 2.5 }}>
                <Grid container spacing={2.2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Nombre completo"
                      fullWidth
                      value={profile.name}
                      onChange={updateProfileField("name")}
                      error={Boolean(profileErrors.name)}
                      helperText={profileErrors.name}
                      InputProps={{
                        startAdornment: (
                          <PersonRoundedIcon
                            sx={{ mr: 1, fontSize: 19, color: "text.secondary" }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Correo electrónico"
                      fullWidth
                      value={user?.email || ""}
                      disabled
                      helperText="Gestionado por la quesería"
                      InputProps={{
                        startAdornment: (
                          <AlternateEmailRoundedIcon
                            sx={{ mr: 1, fontSize: 19, color: "text.secondary" }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Teléfono"
                      fullWidth
                      value={profile.phone}
                      onChange={updateProfileField("phone")}
                      error={Boolean(profileErrors.phone)}
                      helperText={profileErrors.phone || "Para avisos de entrega"}
                      InputProps={{
                        startAdornment: (
                          <PhoneRoundedIcon
                            sx={{ mr: 1, fontSize: 19, color: "text.secondary" }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Ciudad"
                      fullWidth
                      value={profile.city}
                      onChange={updateProfileField("city")}
                      error={Boolean(profileErrors.city)}
                      helperText={profileErrors.city}
                      InputProps={{
                        startAdornment: (
                          <LocationCityRoundedIcon
                            sx={{ mr: 1, fontSize: 19, color: "text.secondary" }}
                          />
                        ),
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<SaveRoundedIcon />}
                      disabled={savingProfile}
                    >
                      {savingProfile ? "Guardando…" : "Guardar cambios"}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: { xs: 2.4, md: 3 } }}>
              <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 0.4 }}>
                <LockResetRoundedIcon sx={{ color: "primary.main" }} />
                <Typography variant="h6">Seguridad</Typography>
              </Stack>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Cambia tu contraseña periódicamente para proteger tu cuenta.
              </Typography>

              {passwordError && (
                <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                  {passwordError}
                </Alert>
              )}

              <Box component="form" onSubmit={savePassword} noValidate sx={{ mt: 2.5 }}>
                <Grid container spacing={2.2}>
                  <Grid size={{ xs: 12 }}>
                    <PasswordField
                      label="Contraseña actual"
                      value={passwords.currentPassword}
                      onChange={updatePasswordField("currentPassword")}
                      error={passwordErrors.currentPassword}
                      helperText={passwordErrors.currentPassword}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <PasswordField
                      label="Nueva contraseña"
                      value={passwords.newPassword}
                      onChange={updatePasswordField("newPassword")}
                      error={passwordErrors.newPassword}
                      helperText={
                        passwordErrors.newPassword ||
                        "Mínimo 8 caracteres con letras y números"
                      }
                      autoComplete="new-password"
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <PasswordField
                      label="Repite la nueva contraseña"
                      value={passwords.confirm}
                      onChange={updatePasswordField("confirm")}
                      error={passwordErrors.confirm}
                      helperText={passwordErrors.confirm}
                      autoComplete="new-password"
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="outlined"
                      startIcon={<LockResetRoundedIcon />}
                      disabled={savingPassword}
                    >
                      {savingPassword ? "Actualizando…" : "Cambiar contraseña"}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ mb: 2.5 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack alignItems="center" textAlign="center">
                <Avatar
                  sx={{
                    width: 86,
                    height: 86,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    fontSize: "1.6rem",
                    fontWeight: 800,
                    mb: 1.6,
                  }}
                >
                  {initials(user?.name)}
                </Avatar>
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: "1.6rem",
                    fontWeight: 700,
                    lineHeight: 1.15,
                  }}
                >
                  {user?.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {user?.email}
                </Typography>
                <Chip
                  label="Miembro del club del queso"
                  size="small"
                  sx={{
                    mt: 1.6,
                    bgcolor: "#F7EBCF",
                    color: "#8A6118",
                    fontWeight: 800,
                    fontSize: "0.68rem",
                  }}
                />
              </Stack>

              <Divider sx={{ my: 2.5 }} />

              <Stack spacing={1.6}>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <CalendarMonthRoundedIcon
                    sx={{ fontSize: 19, color: "text.secondary" }}
                  />
                  <Box>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      Miembro desde
                    </Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.86rem" }}>
                      {user?.createdAt ? dateShort(user.createdAt) : "—"}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <LocationCityRoundedIcon
                    sx={{ fontSize: 19, color: "text.secondary" }}
                  />
                  <Box>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      Ciudad
                    </Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.86rem" }}>
                      {user?.city || "Sin indicar"}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <PhoneRoundedIcon sx={{ fontSize: 19, color: "text.secondary" }} />
                  <Box>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      Teléfono
                    </Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.86rem" }}>
                      {user?.phone || "Sin indicar"}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ bgcolor: "#2A1911", color: "rgba(255,246,230,0.78)" }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.2 }}>
                <VerifiedUserRoundedIcon sx={{ color: "secondary.light" }} />
                <Typography sx={{ color: "#FFF6E6", fontWeight: 800, fontSize: "0.92rem" }}>
                  Compra protegida
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ fontSize: "0.82rem", lineHeight: 1.7 }}>
                Tus datos solo se usan para preparar y entregar tus pedidos. Cada tabla se
                monta a mano el día del envío y viaja en embalaje isotérmico.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
