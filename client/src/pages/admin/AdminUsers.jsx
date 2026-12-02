import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import { adminApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import PasswordField from "../../components/ui/PasswordField.jsx";
import { dateShort, initials } from "../../utils/format.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/;

const emptyForm = { name: "", email: "", password: "", role: "user" };

const roleFilters = [
  { value: "todos", label: "Todos" },
  { value: "admin", label: "Administradores" },
  { value: "user", label: "Clientes" },
];

function CreateUserDialog({ open, onClose, onCreated }) {
  const { notify } = useFeedback();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(emptyForm);
      setErrors({});
      setServerError("");
    }
  }, [open]);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Indica el nombre completo";
    if (!emailRegex.test(form.email.trim())) next.email = "Introduce un correo válido";
    if (!passwordRegex.test(form.password)) {
      next.password = "Mínimo 8 caracteres con letras y números";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setSaving(true);
    setServerError("");
    try {
      const data = await adminApi.createUser({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: form.role,
      });
      notify(data.message);
      onCreated?.();
      onClose();
    } catch (error) {
      const parsed = apiError(error, "No se pudo crear el usuario");
      setServerError(parsed.message);
      setErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Nuevo usuario</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5 }}>
          Crea una cuenta directamente y asígnale el rol adecuado. El usuario podrá acceder
          con este correo y contraseña.
        </Typography>

        {serverError && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {serverError}
          </Alert>
        )}

        <Stack spacing={2.2}>
          <TextField
            label="Nombre completo"
            fullWidth
            value={form.name}
            onChange={update("name")}
            error={Boolean(errors.name)}
            helperText={errors.name}
            placeholder="María Gutiérrez"
          />
          <TextField
            label="Correo electrónico"
            type="email"
            fullWidth
            value={form.email}
            onChange={update("email")}
            error={Boolean(errors.email)}
            helperText={errors.email}
            placeholder="maria@correo.com"
          />
          <PasswordField
            label="Contraseña"
            value={form.password}
            onChange={update("password")}
            error={errors.password}
            helperText={errors.password || "Mínimo 8 caracteres con letras y números"}
            autoComplete="new-password"
          />
          <FormControl fullWidth>
            <InputLabel>Rol</InputLabel>
            <Select label="Rol" value={form.role} onChange={update("role")}>
              <MenuItem value="user">Cliente</MenuItem>
              <MenuItem value="admin">Administrador</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit" disabled={saving}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={submit} disabled={saving}>
          {saving ? "Creando…" : "Crear usuario"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const { notify } = useFeedback();
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("todos");
  const [createOpen, setCreateOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.users({
        q: search.trim() || undefined,
        role: role !== "todos" ? role : undefined,
      });
      setUsers(data.users);
      setAdmins(data.admins);
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(load, search ? 320 : 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, role]);

  const counts = useMemo(() => {
    const now = new Date();
    const newThisMonth = users.filter((item) => {
      const created = new Date(item.createdAt);
      return (
        created.getMonth() === now.getMonth() &&
        created.getFullYear() === now.getFullYear()
      );
    }).length;
    return { total: users.length, newThisMonth };
  }, [users]);

  const changeRole = async (target, nextRole) => {
    if (nextRole === target.role) return;
    setUpdatingId(target.id);
    try {
      const data = await adminApi.updateRole(target.id, nextRole);
      notify(data.message);
      setUsers((current) =>
        current.map((item) => (item.id === target.id ? data.user : item))
      );
      await load();
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setUpdatingId(null);
    }
  };

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      const data = await adminApi.removeUser(toDelete.id);
      notify(data.message);
      setToDelete(null);
      await load();
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Comunidad"
        title="Usuarios de la plataforma"
        subtitle="Gestiona quién puede entrar, asigna roles y mantén la comunidad del queso en orden."
        action={
          <Button
            variant="contained"
            startIcon={<PersonAddAlt1RoundedIcon />}
            onClick={() => setCreateOpen(true)}
          >
            Nuevo usuario
          </Button>
        }
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatCard
            icon={<PeopleAltRoundedIcon />}
            label="Usuarios visibles"
            value={counts.total}
            caption="Según los filtros activos"
            tone="wine"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatCard
            icon={<VerifiedUserRoundedIcon />}
            label="Administradores"
            value={admins}
            caption="Con acceso al panel"
            tone="gold"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <StatCard
            icon={<PersonRoundedIcon />}
            label="Altas este mes"
            value={counts.newThisMonth}
            caption="Nuevos miembros del club"
            tone="olive"
          />
        </Grid>
      </Grid>

      <Card>
        <Box sx={{ p: 2.4 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            alignItems={{ md: "center" }}
          >
            <TextField
              placeholder="Buscar por nombre o correo…"
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              InputProps={{
                startAdornment: (
                  <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} />
                ),
              }}
              sx={{ minWidth: { md: 300 } }}
            />
            <Stack direction="row" spacing={0.8} flexWrap="wrap" sx={{ flexGrow: 1 }}>
              {roleFilters.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  icon={
                    option.value === "admin" ? (
                      <AdminPanelSettingsRoundedIcon sx={{ fontSize: 16 }} />
                    ) : undefined
                  }
                  onClick={() => setRole(option.value)}
                  sx={{
                    bgcolor: role === option.value ? "primary.main" : "#F6EDDF",
                    color: role === option.value ? "#FFF6E6" : "text.secondary",
                    fontWeight: 700,
                    "& .MuiChip-icon": {
                      color: role === option.value ? "#FFF6E6" : "text.secondary",
                    },
                    "&:hover": {
                      bgcolor: role === option.value ? "primary.dark" : "#F0E3CE",
                    },
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 820 }}>
            <TableHead>
              <TableRow>
                <TableCell>Usuario</TableCell>
                <TableCell>Rol</TableCell>
                <TableCell>Ciudad</TableCell>
                <TableCell>Teléfono</TableCell>
                <TableCell>Alta</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? Array.from({ length: 5 }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell colSpan={6}>
                        <Skeleton variant="rounded" height={42} />
                      </TableCell>
                    </TableRow>
                  ))
                : users.map((item) => {
                    const isSelf = item.id === currentUser?.id;
                    return (
                      <TableRow key={item.id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar
                              sx={{
                                width: 42,
                                height: 42,
                                bgcolor: isSelf ? "primary.main" : "#EADFCB",
                                color: isSelf ? "primary.contrastText" : "primary.main",
                                fontSize: "0.82rem",
                                fontWeight: 800,
                              }}
                            >
                              {initials(item.name)}
                            </Avatar>
                            <Box>
                              <Stack direction="row" spacing={0.8} alignItems="center">
                                <Typography sx={{ fontWeight: 700, fontSize: "0.88rem" }}>
                                  {item.name}
                                </Typography>
                                {isSelf && (
                                  <Chip
                                    size="small"
                                    label="Tú"
                                    sx={{
                                      height: 19,
                                      fontSize: "0.63rem",
                                      bgcolor: "#F2E2DE",
                                      color: "primary.main",
                                    }}
                                  />
                                )}
                              </Stack>
                              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                {item.email}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Select
                            size="small"
                            value={item.role}
                            disabled={isSelf || updatingId === item.id}
                            onChange={(event) => changeRole(item, event.target.value)}
                            renderValue={(value) => (
                              <Chip
                                size="small"
                                label={value === "admin" ? "Administrador" : "Cliente"}
                                sx={{
                                  fontWeight: 800,
                                  fontSize: "0.68rem",
                                  bgcolor: value === "admin" ? "#F7EBCF" : "#E9EEE4",
                                  color: value === "admin" ? "#8A6118" : "#4E6B3C",
                                }}
                              />
                            )}
                            sx={{
                              minWidth: 142,
                              "& .MuiSelect-select": { py: 0.7 },
                              "& fieldset": { borderColor: "transparent" },
                              "&:hover fieldset": { borderColor: "divider" },
                            }}
                          >
                            <MenuItem value="user">Cliente</MenuItem>
                            <MenuItem value="admin">Administrador</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: "0.84rem", color: "text.secondary" }}>
                            {item.city || "—"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: "0.84rem", color: "text.secondary" }}>
                            {item.phone || "—"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontSize: "0.82rem" }}>
                            {dateShort(item.createdAt)}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Tooltip
                            title={
                              isSelf
                                ? "No puedes eliminar tu propia cuenta"
                                : "Eliminar usuario"
                            }
                          >
                            <span>
                              <IconButton
                                size="small"
                                color="error"
                                disabled={isSelf}
                                onClick={() => setToDelete(item)}
                              >
                                <DeleteOutlineRoundedIcon fontSize="small" />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    );
                  })}
            </TableBody>
          </Table>
        </TableContainer>

        {!loading && users.length === 0 && (
          <Box sx={{ p: 2.5 }}>
            <EmptyState
              icon={<SearchRoundedIcon />}
              title="No encontramos usuarios"
              description="Prueba con otro término de búsqueda o crea una nueva cuenta para la comunidad."
              actionLabel="Crear usuario"
              onAction={() => setCreateOpen(true)}
            />
          </Box>
        )}
      </Card>

      <CreateUserDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={load}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar usuario"
        message={`¿Seguro que quieres eliminar a ${toDelete?.name}? Se borrarán también sus pedidos y tablas guardadas. Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        loading={deleting}
        onClose={() => setToDelete(null)}
        onConfirm={remove}
      />
    </Box>
  );
}
