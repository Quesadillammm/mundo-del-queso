import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import { ordersApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import { StatusChip } from "../../components/ui/Chips.jsx";
import { dateShort, dateTime, cop, statusLabel } from "../../utils/format.js";

const filters = [
  { value: "todos", label: "Todos" },
  { value: "pendiente", label: "Pendientes" },
  { value: "preparando", label: "Preparando" },
  { value: "enviado", label: "Enviados" },
  { value: "entregado", label: "Entregados" },
  { value: "cancelado", label: "Cancelados" },
];

function itemCount(order) {
  return order.items.reduce((sum, item) => sum + item.qty, 0);
}

export default function UserOrders() {
  const { notify } = useFeedback();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("todos");
  const [detail, setDetail] = useState(null);
  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await ordersApi.list();
      setOrders(data.orders);
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = useMemo(
    () => (filter === "todos" ? orders : orders.filter((order) => order.status === filter)),
    [orders, filter]
  );

  const summary = useMemo(() => {
    const active = orders.filter((order) => order.status !== "cancelado");
    return {
      count: orders.length,
      spent: active.reduce((sum, order) => sum + order.total, 0),
      inProgress: orders.filter((order) =>
        ["pendiente", "preparando", "enviado"].includes(order.status)
      ).length,
      delivered: orders.filter((order) => order.status === "entregado").length,
    };
  }, [orders]);

  const cancel = async () => {
    if (!toCancel) return;
    setCancelling(true);
    try {
      const data = await ordersApi.cancel(toCancel._id);
      notify(data.message || "Pedido cancelado");
      if (detail?._id === toCancel._id) setDetail(data.order);
      setToCancel(null);
      await load();
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Seguimiento"
        title="Mis pedidos"
        subtitle="Consulta el estado de cada pedido, revisa tus direcciones de entrega y gestiona las cancelaciones."
        action={
          <Button
            variant="outlined"
            startIcon={<ShoppingBagRoundedIcon />}
            onClick={() => navigate("/panel/catalogo")}
          >
            Seguir comprando
          </Button>
        }
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<ReceiptLongRoundedIcon />}
            label="Pedidos"
            value={summary.count}
            caption="Historial completo"
            tone="wine"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<PaymentsRoundedIcon />}
            label="Total comprado"
            value={cop(summary.spent)}
            caption="Sin pedidos cancelados"
            tone="gold"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<LocalShippingRoundedIcon />}
            label="En curso"
            value={summary.inProgress}
            caption="En preparación o camino"
            tone="blue"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<ShoppingBagRoundedIcon />}
            label="Entregados"
            value={summary.delivered}
            caption="Disfrutados en casa"
            tone="olive"
          />
        </Grid>
      </Grid>

      <Stack direction="row" spacing={0.8} flexWrap="wrap" sx={{ mb: 2.5 }}>
        {filters.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            onClick={() => setFilter(option.value)}
            sx={{
              bgcolor: filter === option.value ? "primary.main" : "#F6EDDF",
              color: filter === option.value ? "#FFF6E6" : "text.secondary",
              fontWeight: 700,
              "&:hover": {
                bgcolor: filter === option.value ? "primary.dark" : "#F0E3CE",
              },
            }}
          />
        ))}
      </Stack>

      {loading ? (
        <Stack spacing={2}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} variant="rounded" height={150} sx={{ borderRadius: 4 }} />
          ))}
        </Stack>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<ShoppingBagRoundedIcon />}
          title={
            orders.length === 0 ? "Aún no has hecho ningún pedido" : "Sin pedidos en este estado"
          }
          description={
            orders.length === 0
              ? "Encuentra tus quesos favoritos en el catálogo y prepara tu primera selección."
              : "Prueba con otro filtro para encontrar el pedido que buscas."
          }
          actionLabel={orders.length === 0 ? "Ir al catálogo" : "Ver todos"}
          onAction={() =>
            orders.length === 0 ? navigate("/panel/catalogo") : setFilter("todos")
          }
        />
      ) : (
        <Stack spacing={2}>
          {visible.map((order) => (
            <Card key={order._id}>
              <CardContent sx={{ p: { xs: 2.2, md: 2.8 } }}>
                <Stack
                  direction={{ xs: "column", md: "row" }}
                  spacing={2}
                  alignItems={{ md: "center" }}
                >
                  <Stack direction="row" spacing={1.2} alignItems="center" sx={{ minWidth: 190 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2.5,
                        bgcolor: "#F2E7D4",
                        display: "grid",
                        placeItems: "center",
                        color: "primary.main",
                      }}
                    >
                      <ReceiptLongRoundedIcon />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: "0.92rem" }}>
                        {order.reference}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {dateShort(order.createdAt)}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={0.8} sx={{ flexGrow: 1 }}>
                    {order.items.slice(0, 5).map((item, index) => (
                      <Box
                        key={`${order._id}-${index}`}
                        component="img"
                        src={item.image || "/images/tabla.jpg"}
                        alt={item.name}
                        title={item.name}
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          objectFit: "cover",
                          border: "1px solid",
                          borderColor: "rgba(43,28,20,0.1)",
                        }}
                      />
                    ))}
                    {order.items.length > 5 && (
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          bgcolor: "#F0E3CE",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "0.72rem",
                          fontWeight: 800,
                          color: "text.secondary",
                        }}
                      >
                        +{order.items.length - 5}
                      </Box>
                    )}
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ minWidth: 140 }}
                  >
                    <StatusChip status={order.status} />
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      {itemCount(order)} uds.
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{ fontWeight: 800, fontSize: "1.05rem", minWidth: 90, textAlign: { md: "right" } }}
                  >
                    {cop(order.total)}
                  </Typography>

                  <Stack direction="row" spacing={0.8}>
                    <Button size="small" variant="outlined" onClick={() => setDetail(order)}>
                      Detalle
                    </Button>
                    {order.status === "pendiente" && (
                      <Button
                        size="small"
                        color="error"
                        onClick={() => setToCancel(order)}
                      >
                        Cancelar
                      </Button>
                    )}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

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
                sx={{ mb: 2.2 }}
              >
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {dateTime(detail.createdAt)}
                </Typography>
                <StatusChip status={detail.status} />
              </Stack>

              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "#FBF5EA",
                  border: "1px solid",
                  borderColor: "divider",
                  mb: 2.5,
                }}
              >
                <Typography sx={{ fontWeight: 800, fontSize: "0.84rem", mb: 1 }}>
                  Entrega
                </Typography>
                <Stack spacing={0.8}>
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
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CalendarMonthRoundedIcon
                      sx={{ fontSize: 17, color: "text.secondary" }}
                    />
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      Estado actual: {statusLabel[detail.status]}
                    </Typography>
                  </Stack>
                </Stack>
              </Box>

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

              {detail.status === "pendiente" && (
                <Button
                  color="error"
                  variant="outlined"
                  fullWidth
                  sx={{ mt: 2.5 }}
                  onClick={() => {
                    setToCancel(detail);
                    setDetail(null);
                  }}
                >
                  Cancelar este pedido
                </Button>
              )}
            </DialogContent>
          </>
        )}
      </Dialog>

      <ConfirmDialog
        open={Boolean(toCancel)}
        title="Cancelar pedido"
        message={`¿Seguro que quieres cancelar el pedido ${toCancel?.reference}? Los productos volverán al catálogo y no se realizará ningún cargo.`}
        confirmLabel="Cancelar pedido"
        cancelLabel="Volver"
        loading={cancelling}
        onClose={() => setToCancel(null)}
        onConfirm={cancel}
      />
    </Box>
  );
}
