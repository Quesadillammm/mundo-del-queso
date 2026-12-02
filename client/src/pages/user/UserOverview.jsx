import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import WineBarRoundedIcon from "@mui/icons-material/WineBarRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import { boardsApi, cheesesApi, ordersApi } from "../../api/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import CheeseCard from "../../components/ui/CheeseCard.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { StatusChip } from "../../components/ui/Chips.jsx";
import { dateShort, cop } from "../../utils/format.js";

export default function UserOverview() {
  const { user } = useAuth();
  const { add } = useCart();
  const { notify } = useFeedback();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [boards, setBoards] = useState([]);
  const [cheeses, setCheeses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [ordersData, boardsData, cheesesData] = await Promise.all([
          ordersApi.list(),
          boardsApi.list(),
          cheesesApi.list({ sort: "intensity_desc" }),
        ]);
        if (!active) return;
        setOrders(ordersData.orders);
        setBoards(boardsData.boards);
        setCheeses(cheesesData.cheeses);
      } catch (err) {
        if (active) setError(err?.response?.data?.message || "No se pudo cargar tu panel");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const active = orders.filter((order) => order.status !== "cancelado");
    return {
      spent: active.reduce((sum, order) => sum + order.total, 0),
      pending: orders.filter((order) =>
        ["pendiente", "preparando", "enviado"].includes(order.status)
      ).length,
    };
  }, [orders]);

  const featured = useMemo(() => {
    const selection = cheeses.filter((cheese) => cheese.featured);
    return (selection.length >= 4 ? selection : cheeses).slice(0, 4);
  }, [cheeses]);

  const firstName = user?.name?.split(" ")[0] || "amante del queso";

  const handleAdd = (cheese) => {
    add(cheese, 1);
    notify(`${cheese.name} añadido a tu cesta`);
  };

  return (
    <Box>
      <PageHeader
        eyebrow="Tu espacio gastronómico"
        title={`Hola, ${firstName}`}
        subtitle="Tu despensa de quesos, tus tablas favoritas y tus pedidos, todo en un mismo lugar."
        action={
          <Stack direction="row" spacing={1.2}>
            <Button
              variant="outlined"
              startIcon={<StorefrontRoundedIcon />}
              onClick={() => navigate("/panel/catalogo")}
            >
              Ver catálogo
            </Button>
            <Button
              variant="contained"
              startIcon={<AutoAwesomeRoundedIcon />}
              onClick={() => navigate("/panel/tablas")}
            >
              Crear tabla
            </Button>
          </Stack>
        }
      />

      {error && (
        <Box
          sx={{
            mb: 3,
            p: 2,
            borderRadius: 3,
            bgcolor: "#F3DFDB",
            color: "#8E3A30",
            fontWeight: 600,
          }}
        >
          {error}
        </Box>
      )}

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12 }}>
          <Card
            sx={{
              overflow: "hidden",
              position: "relative",
              minHeight: { xs: 240, md: 280 },
              display: "flex",
              alignItems: "flex-end",
              color: "#FFF6E6",
            }}
          >
            <Box
              component="img"
              src="/images/tabla.jpg"
              alt="Tabla de quesos artesanal"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(100deg, rgba(30,16,9,0.92) 0%, rgba(30,16,9,0.62) 48%, rgba(30,16,9,0.15) 100%)",
              }}
            />
            <Box sx={{ position: "relative", p: { xs: 3, md: 4.5 }, maxWidth: 620 }}>
              <Typography
                variant="overline"
                sx={{ color: "secondary.light", display: "block", mb: 1 }}
              >
                El ritual de la tabla
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                  fontSize: { xs: "1.9rem", md: "2.6rem" },
                  lineHeight: 1.08,
                  fontWeight: 600,
                }}
              >
                Una buena tabla empieza por elegir con calma
              </Typography>
              <Typography sx={{ color: "rgba(255,246,230,0.75)", mt: 1.4, mb: 2.4 }}>
                Combina frescos, curados y azules en las porciones justas. Nosotros nos
                encargamos de que lleguen en su punto perfecto.
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => navigate("/panel/tablas")}
              >
                Diseñar mi tabla
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<ShoppingBagRoundedIcon />}
            label="Pedidos"
            value={loading ? "—" : orders.length}
            caption="Desde que te uniste"
            tone="wine"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<WineBarRoundedIcon />}
            label="Tablas guardadas"
            value={loading ? "—" : boards.length}
            caption="Tus combinaciones favoritas"
            tone="gold"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<PaymentsRoundedIcon />}
            label="Total gastado"
            value={loading ? "—" : cop(stats.spent)}
            caption="Sin pedidos cancelados"
            tone="olive"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<PendingActionsRoundedIcon />}
            label="En curso"
            value={loading ? "—" : stats.pending}
            caption="Pedidos en preparación"
            tone="blue"
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: { xs: 2.4, md: 3 } }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Box>
                  <Typography variant="h6">Tus últimos pedidos</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    Sigue la preparación y entrega de tu selección
                  </Typography>
                </Box>
                <Button
                  size="small"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => navigate("/panel/pedidos")}
                >
                  Ver todos
                </Button>
              </Stack>

              {loading ? (
                <Stack spacing={1.2}>
                  {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={index} variant="rounded" height={68} />
                  ))}
                </Stack>
              ) : orders.length === 0 ? (
                <EmptyState
                  icon={<ShoppingBagRoundedIcon />}
                  title="Aún no has hecho pedidos"
                  description="Cuando encuentres tus quesos favoritos aparecerán aquí con su seguimiento."
                  actionLabel="Explorar catálogo"
                  onAction={() => navigate("/panel/catalogo")}
                />
              ) : (
                <Stack divider={<Divider flexItem />} spacing={1.4}>
                  {orders.slice(0, 4).map((order) => (
                    <Stack
                      key={order._id}
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1.5}
                      alignItems={{ sm: "center" }}
                      sx={{ py: 0.4 }}
                    >
                      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography sx={{ fontWeight: 800, fontSize: "0.88rem" }}>
                            {order.reference}
                          </Typography>
                          <StatusChip status={order.status} />
                        </Stack>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {dateShort(order.createdAt)} ·{" "}
                          {order.items.reduce((sum, item) => sum + item.qty, 0)} productos
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={1.4} alignItems="center">
                        <Typography sx={{ fontWeight: 800 }}>{cop(order.total)}</Typography>
                        <Button
                          size="small"
                          onClick={() => navigate("/panel/pedidos")}
                          sx={{ minWidth: 0, px: 1.4 }}
                        >
                          Detalle
                        </Button>
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: { xs: 2.4, md: 3 } }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Box>
                  <Typography variant="h6">Tus tablas</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    Combinaciones listas para pedir
                  </Typography>
                </Box>
                <Button
                  size="small"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => navigate("/panel/tablas")}
                >
                  Gestionar
                </Button>
              </Stack>

              {loading ? (
                <Stack spacing={1.2}>
                  {Array.from({ length: 2 }).map((_, index) => (
                    <Skeleton key={index} variant="rounded" height={78} />
                  ))}
                </Stack>
              ) : boards.length === 0 ? (
                <EmptyState
                  icon={<WineBarRoundedIcon />}
                  title="Crea tu primera tabla"
                  description="Elige entre 2 y 8 quesos, ajusta las porciones y guarda tu combinación."
                  actionLabel="Diseñar tabla"
                  onAction={() => navigate("/panel/tablas")}
                />
              ) : (
                <Stack spacing={1.3}>
                  {boards.slice(0, 3).map((board) => (
                    <Box
                      key={board._id}
                      sx={{
                        p: 1.6,
                        borderRadius: 3,
                        bgcolor: "#FBF5EA",
                        border: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={1}
                      >
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontWeight: 800,
                              fontSize: "0.9rem",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {board.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary" }}>
                            {board.occasion} · {board.items.length} quesos
                          </Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 800, whiteSpace: "nowrap" }}>
                          {cop(board.totalPrice)}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.6} sx={{ mt: 1 }}>
                        {board.items.slice(0, 5).map((item, index) => (
                          <Box
                            key={`${board._id}-${index}`}
                            component="img"
                            src={item.cheese?.image || "/images/tabla.jpg"}
                            alt={item.cheese?.name || "Queso"}
                            sx={{
                              width: 30,
                              height: 30,
                              borderRadius: 1.5,
                              objectFit: "cover",
                              border: "1px solid",
                              borderColor: "rgba(43,28,20,0.1)",
                            }}
                          />
                        ))}
                        {board.items.length > 5 && (
                          <Box
                            sx={{
                              width: 30,
                              height: 30,
                              borderRadius: 1.5,
                              bgcolor: "#F0E3CE",
                              display: "grid",
                              placeItems: "center",
                              fontSize: "0.65rem",
                              fontWeight: 800,
                              color: "text.secondary",
                            }}
                          >
                            +{board.items.length - 5}
                          </Box>
                        )}
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mt: 1, mb: 0.5 }}
          >
            <Box>
              <Typography variant="h5">Selección de la casa</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Los quesos que nuestros maestros recomiendan esta temporada
              </Typography>
            </Box>
            <Button
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => navigate("/panel/catalogo")}
            >
              Ver todo el catálogo
            </Button>
          </Stack>
        </Grid>

        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Skeleton variant="rounded" height={360} sx={{ borderRadius: 4 }} />
              </Grid>
            ))
          : featured.map((cheese) => (
              <Grid key={cheese._id} size={{ xs: 12, sm: 6, lg: 3 }}>
                <CheeseCard cheese={cheese} onAdd={handleAdd} addLabel="Añadir" />
              </Grid>
            ))}
      </Grid>
    </Box>
  );
}
