import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Card,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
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
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import { ordersApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { StatusChip } from "../../components/ui/Chips.jsx";
import { dateShort, dateTime, cop, statusLabel } from "../../utils/format.js";

const statuses = ["pendiente", "preparando", "enviado", "entregado", "cancelado"];

const statusOptions = [
  { value: "todos", label: "Todos" },
  ...statuses.map((status) => ({ value: status, label: statusLabel[status] })),
];

function itemsCount(order) {
  return order.items.reduce((sum, item) => sum + item.qty, 0);
}

export default function AdminOrders() {
  const { notify } = useFeedback();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("todos");
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const load = async (status = filter) => {
    setLoading(true);
    try {
      const data = await ordersApi.list(
        status !== "todos" ? { status } : {}
      );
      setOrders(data.orders);
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return orders;
    return orders.filter((order) =>
      [order.reference, order.user?.name, order.user?.email]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [orders, search]);

  const summary = useMemo(() => {
    const active = orders.filter((order) => order.status !== "cancelado");
    return {
      revenue: active.reduce((sum, order) => sum + order.total, 0),
      pending: orders.filter((order) => order.status === "pendiente").length,
      shipping: orders.filter((order) => order.status === "enviado").length,
      delivered: orders.filter((order) => order.status === "entregado").length,
    };
  }, [orders]);

  const changeStatus = async (order, status) => {
    if (status === order.status) return;
    setUpdatingId(order._id);
    try {
      const data = await ordersApi.updateStatus(order._id, status);
      notify(data.message || "Estado del pedido actualizado");
      if (detail && detail._id === order._id) setDetail(data.order);
      await load();
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Operaciones"
        title="Pedidos de la quesería"
        subtitle="Revisa cada pedido, actualiza su estado de preparación y controla las entregas de la casa."
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<PaymentsRoundedIcon />}
            label="Facturación"
            value={cop(summary.revenue)}
            caption="Pedidos no cancelados"
            tone="wine"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<PendingActionsRoundedIcon />}
            label="Pendientes"
            value={summary.pending}
            caption="Por preparar"
            tone="gold"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<LocalShippingRoundedIcon />}
            label="En camino"
            value={summary.shipping}
            caption="Pedidos enviados"
            tone="blue"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<TaskAltRoundedIcon />}
            label="Entregados"
            value={summary.delivered}
            caption="Completados"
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
              placeholder="Buscar pedido, cliente…"
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              InputProps={{
                startAdornment: (
                  <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} />
                ),
              }}
              sx={{ minWidth: { md: 280 } }}
            />
            <Stack direction="row" spacing={0.8} flexWrap="wrap" sx={{ flexGrow: 1 }}>
              {statusOptions.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  onClick={() => setFilter(option.value)}
                  sx={{
                    bgcolor: filter === option.value ? "primary.main" : "#F6EDDF",
                    color: filter === option.value ? "#FFF6E6" : "text.secondary",
                    fontWeight: 700,
                    "&:hover": {
                      bgcolor:
                        filter === option.value ? "primary.dark" : "#F0E3CE",
                    },
                  }}
                />
              ))}
            </Stack>
            <FormControl size="small" sx={{ minWidth: 170 }}>
              <InputLabel>Estado</InputLabel>
              <Select
                label="Estado"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                {statusOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 900 }}>
            <TableHead>
              <TableRow>
                <TableCell>Pedido</TableCell>
                <TableCell>Cliente</TableCell>
                <TableCell>Artículos</TableCell>
                <TableCell align="right">Total</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? Array.from({ length: 5 }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell colSpan={6}>
                        <Skeleton variant="rounded" height={40} />
                      </TableCell>
                    </TableRow>
                  ))
                : filtered.map((order) => (
                    <TableRow key={order._id} hover>
                      <TableCell>
                        <Typography sx={{ fontWeight: 800, fontSize: "0.84rem" }}>
                          {order.reference}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {dateShort(order.createdAt)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: "0.86rem", fontWeight: 700 }}>
                          {order.user?.name || "Cliente eliminado"}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {order.user?.email || "—"}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: "0.84rem" }}>
                          {itemsCount(order)} {itemsCount(order) === 1 ? "unidad" : "unidades"}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {order.items.length}{" "}
                          {order.items.length === 1 ? "referencia" : "referencias"}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography sx={{ fontWeight: 800, fontSize: "0.88rem" }}>
                          {cop(order.total)}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          envío {order.shipping === 0 ? "gratis" : cop(order.shipping)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Select
                          size="small"
                          value={order.status}
                          onChange={(event) => changeStatus(order, event.target.value)}
                          disabled={updatingId === order._id}
                          renderValue={(value) => <StatusChip status={value} />}
                          sx={{
                            minWidth: 132,
                            bgcolor: "transparent",
                            "& .MuiSelect-select": { py: 0.7 },
                            "& fieldset": { border: "none" },
                            "&:hover": { bgcolor: "rgba(43,28,20,0.04)" },
                          }}
                        >
                          {statuses.map((status) => (
                            <MenuItem key={status} value={status}>
                              {statusLabel[status]}
                            </MenuItem>
                          ))}
                        </Select>
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="Ver detalle">
                          <IconButton size="small" onClick={() => setDetail(order)}>
                            <VisibilityRoundedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </TableContainer>

        {!loading && filtered.length === 0 && (
          <Box sx={{ p: 2.5 }}>
            <EmptyState
              icon={<SearchRoundedIcon />}
              title="Sin pedidos que mostrar"
              description="No hay pedidos que coincidan con este filtro. Prueba con otro estado o limpia la búsqueda."
            />
          </Box>
        )}
      </Card>

      <Dialog
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        maxWidth="sm"
        fullWidth
        scroll="paper"
      >
        {detail && (
          <>
            <DialogTitle>Pedido {detail.reference}</DialogTitle>
            <DialogContent dividers>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2.5 }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 800 }}>{detail.user?.name}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {detail.user?.email}
                  </Typography>
                </Box>
                <StatusChip status={detail.status} />
              </Stack>

              <Stack spacing={1.2} sx={{ mb: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CalendarMonthRoundedIcon sx={{ fontSize: 17, color: "text.secondary" }} />
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {dateTime(detail.createdAt)}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <PlaceRoundedIcon sx={{ fontSize: 17, color: "text.secondary" }} />
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {detail.shippingAddress?.street}, {detail.shippingAddress?.city}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <PhoneRoundedIcon sx={{ fontSize: 17, color: "text.secondary" }} />
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {detail.shippingAddress?.phone}
                  </Typography>
                </Stack>
              </Stack>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={1.4}>
                {detail.items.map((item, index) => (
                  <Stack key={`${item.name}-${index}`} direction="row" spacing={1.5}>
                    <Box
                      component="img"
                      src={item.image || "/images/tabla.jpg"}
                      alt={item.name}
                      sx={{
                        width: 54,
                        height: 54,
                        borderRadius: 2,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Stack direction="row" justifyContent="space-between" spacing={1}>
                        <Typography sx={{ fontWeight: 700, fontSize: "0.88rem" }}>
                          {item.name}
                        </Typography>
                        <Typography sx={{ fontWeight: 800, fontSize: "0.88rem" }}>
                          {cop(item.unitPrice * item.qty)}
                        </Typography>
                      </Stack>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {item.qty} × {cop(item.unitPrice)} ·{" "}
                        {item.kind === "tabla" ? "Tabla de degustación" : "Queso"}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              <Divider sx={{ my: 2.2 }} />

              <Stack spacing={0.5}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Subtotal
                  </Typography>
                  <Typography variant="body2">{cop(detail.subtotal)}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Envío
                  </Typography>
                  <Typography variant="body2">
                    {detail.shipping === 0 ? "Gratis" : cop(detail.shipping)}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" sx={{ pt: 0.6 }}>
                  <Typography sx={{ fontWeight: 800 }}>Total</Typography>
                  <Typography sx={{ fontWeight: 800 }}>{cop(detail.total)}</Typography>
                </Stack>
              </Stack>

              <FormControl fullWidth size="small" sx={{ mt: 3 }}>
                <InputLabel>Actualizar estado</InputLabel>
                <Select
                  label="Actualizar estado"
                  value={detail.status}
                  onChange={(event) => changeStatus(detail, event.target.value)}
                  disabled={updatingId === detail._id}
                >
                  {statuses.map((status) => (
                    <MenuItem key={status} value={status}>
                      {statusLabel[status]}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
}
