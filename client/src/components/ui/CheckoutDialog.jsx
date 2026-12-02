import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import { ordersApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import { cop } from "../../utils/format.js";

export default function CheckoutDialog({
  open,
  onClose,
  payload,
  lines = [],
  subtotal = 0,
  shipping = 0,
  total = 0,
  onSuccess,
}) {
  const { user } = useAuth();
  const { notify } = useFeedback();
  const [form, setForm] = useState({ street: "", city: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({
        street: "",
        city: user?.city || "",
        phone: user?.phone || "",
      });
      setErrors({});
      setServerError("");
    }
  }, [open, user]);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.street.trim().length < 5) {
      next.street = "Indica la calle, número y piso de entrega";
    }
    if (form.city.trim().length < 2) next.city = "Indica la ciudad";
    if (form.phone.trim().length < 6) next.phone = "Indica un teléfono de contacto";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    setServerError("");
    try {
      const data = await ordersApi.create({
        ...payload,
        shippingAddress: {
          street: form.street.trim(),
          city: form.city.trim(),
          phone: form.phone.trim(),
        },
      });
      notify(data.message || "Pedido realizado correctamente");
      onSuccess?.(data.order);
      onClose();
    } catch (error) {
      const parsed = apiError(error, "No se pudo completar el pedido");
      setServerError(parsed.message);
      setErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Finalizar pedido</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5 }}>
          Indica dónde quieres recibir tu selección. Enviamos en 24/48 h con
          embalaje isotérmico.
        </Typography>

        {serverError && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {serverError}
          </Alert>
        )}

        <Stack spacing={2}>
          <TextField
            label="Dirección de entrega"
            placeholder="Calle, número, piso…"
            fullWidth
            value={form.street}
            onChange={update("street")}
            error={Boolean(errors.street)}
            helperText={errors.street}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Ciudad"
              fullWidth
              value={form.city}
              onChange={update("city")}
              error={Boolean(errors.city)}
              helperText={errors.city}
            />
            <TextField
              label="Teléfono"
              fullWidth
              value={form.phone}
              onChange={update("phone")}
              error={Boolean(errors.phone)}
              helperText={errors.phone}
            />
          </Stack>
        </Stack>

        <Box
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 3,
            bgcolor: "#F7EFE1",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          {lines.map((line, index) => (
            <Stack
              key={`${line.name}-${index}`}
              direction="row"
              justifyContent="space-between"
              spacing={2}
              sx={{ mb: 0.8 }}
            >
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {line.qty ? `${line.qty} × ` : ""}
                {line.name}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                {cop(line.price)}
              </Typography>
            </Stack>
          ))}
          <Divider sx={{ my: 1.2 }} />
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Subtotal
            </Typography>
            <Typography variant="body2">{cop(subtotal)}</Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between" sx={{ mt: 0.4 }}>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", display: "flex", alignItems: "center", gap: 0.6 }}
            >
              <LocalShippingRoundedIcon sx={{ fontSize: 16 }} /> Envío
            </Typography>
            <Typography variant="body2">
              {shipping === 0 ? "Gratis" : cop(shipping)}
            </Typography>
          </Stack>
          <Divider sx={{ my: 1.2 }} />
          <Stack direction="row" justifyContent="space-between">
            <Typography sx={{ fontWeight: 800 }}>Total</Typography>
            <Typography sx={{ fontWeight: 800 }}>{cop(total)}</Typography>
          </Stack>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit" disabled={loading}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={submit} disabled={loading}>
          {loading ? "Procesando…" : "Confirmar pedido"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
