import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { adminApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useAuth } from "../../context/AuthContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import { StatusChip } from "../../components/ui/Chips.jsx";
import { dateShort, cop, statusLabel } from "../../utils/format.js";
import { statusStyles, categoryStyles } from "../../theme.js";

export default function AdminOverview() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminApi
      .stats()
      .then((response) => {
        if (active) setData(response.stats);
      })
      .catch((err) => {
        if (active) setError(apiError(err).message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const firstName = user?.name?.split(" ")[0] || "administrador";
  const maxStatus = data
    ? Math.max(1, ...Object.values(data.statusCounts))
    : 1;
  const totalCategories = data
    ? data.categories.reduce((sum, item) => sum + item.count, 0) || 1
    : 1;

  return (
    <Box>
      <PageHeader
        eyebrow="Panel de administración"
        title={`Hola, ${firstName}`}
        subtitle="Este es el pulso de la quesería hoy: ventas, pedidos y estado del catálogo en un vistazo."
        action={
          <Stack direction="row" spacing={1.2}>
            <Button
              variant="outlined"
              onClick={() => navigate("/admin/pedidos")}
              startIcon={<ReceiptLongRoundedIcon />}
            >
              Ver pedidos
            </Button>
            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              onClick={() => navigate("/admin/catalogo?nuevo=1")}
            >
              Nuevo queso
            </Button>
          </Stack>
        }
      />

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Grid container spacing={2.5}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Skeleton variant="rounded" height={178} sx={{ borderRadius: 4 }} />
            </Grid>
          ))}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Skeleton variant="rounded" height={380} sx={{ borderRadius: 4 }} />
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Skeleton variant="rounded" height={380} sx={{ borderRadius: 4 }} />
          </Grid>
        </Grid>
      ) : (
        data && (
          <>
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                  icon={<PaymentsRoundedIcon />}
                  label="Ingresos totales"
                  value={cop(data.revenue)}
                  caption="Pedidos no cancelados"
                  tone="wine"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                  icon={<ReceiptLongRoundedIcon />}
                  label="Pedidos"
                  value={data.orders}
                  caption={`${data.statusCounts.pendiente} pendientes de preparar`}
                  tone="gold"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                  icon={<PeopleAltRoundedIcon />}
                  label="Usuarios"
                  value={data.users}
                  caption={`${data.boards} tablas creadas`}
                  tone="blue"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard
                  icon={<Inventory2RoundedIcon />}
                  label="Quesos activos"
                  value={data.products}
                  caption={`${data.lowStock.length} con stock bajo`}
                  tone="olive"
                />
              </Grid>

              <Grid size={{ xs: 12, lg: 8 }}>
                <Card sx={{ height: "100%" }}>
                  <CardContent sx={{ p: { xs: 2.2, md: 3 } }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <Box>
                        <Typography variant="h6">Pedidos recientes</Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          Últimos movimientos de la tienda
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        endIcon={<ArrowForwardRoundedIcon />}
                        onClick={() => navigate("/admin/pedidos")}
                      >
                        Ver todos
                      </Button>
                    </Stack>

                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Pedido</TableCell>
                            <TableCell>Cliente</TableCell>
                            <TableCell>Fecha</TableCell>
                            <TableCell align="right">Total</TableCell>
                            <TableCell align="right">Estado</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {data.recentOrders.map((order) => (
                            <TableRow key={order._id} hover>
                              <TableCell>
                                <Typography sx={{ fontWeight: 800, fontSize: "0.82rem" }}>
                                  {order.reference}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography sx={{ fontSize: "0.84rem" }}>
                                  {order.user?.name || "Cliente eliminado"}
                                </Typography>
                                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                  {order.user?.email || "—"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography sx={{ fontSize: "0.82rem" }}>
                                  {dateShort(order.createdAt)}
                                </Typography>
                              </TableCell>
                              <TableCell align="right">
                                <Typography sx={{ fontWeight: 800, fontSize: "0.84rem" }}>
                                  {cop(order.total)}
                                </Typography>
                              </TableCell>
                              <TableCell align="right">
                                <StatusChip status={order.status} />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, lg: 4 }}>
                <Stack spacing={2.5} sx={{ height: "100%" }}>
                  <Card>
                    <CardContent sx={{ p: 2.6 }}>
                      <Typography variant="h6" sx={{ mb: 2 }}>
                        Estado de los pedidos
                      </Typography>
                      <Stack spacing={1.8}>
                        {Object.entries(data.statusCounts).map(([status, count]) => (
                          <Box key={status}>
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              sx={{ mb: 0.6 }}
                            >
                              <Typography sx={{ fontSize: "0.82rem", fontWeight: 700 }}>
                                {statusLabel[status]}
                              </Typography>
                              <Typography
                                sx={{ fontSize: "0.82rem", color: "text.secondary" }}
                              >
                                {count}
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(count / maxStatus) * 100}
                              sx={{
                                height: 7,
                                borderRadius: 999,
                                bgcolor: "#F0E6D5",
                                "& .MuiLinearProgress-bar": {
                                  bgcolor: statusStyles[status].color,
                                  borderRadius: 999,
                                },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>

                      <Divider sx={{ my: 2.2 }} />

                      <Typography sx={{ fontWeight: 800, fontSize: "0.86rem", mb: 1.4 }}>
                        Catálogo por familia
                      </Typography>
                      <Stack direction="row" flexWrap="wrap" gap={0.8}>
                        {data.categories.map((item) => (
                          <Chip
                            key={item.category}
                            size="small"
                            label={`${categoryStyles[item.category]?.label}: ${item.count}`}
                            sx={{
                              bgcolor: categoryStyles[item.category]?.background,
                              color: categoryStyles[item.category]?.color,
                              fontWeight: 700,
                            }}
                          />
                        ))}
                        <Chip
                          size="small"
                          label={`${totalCategories} en total`}
                          variant="outlined"
                          sx={{ fontWeight: 700 }}
                        />
                      </Stack>
                    </CardContent>
                  </Card>

                  <Card sx={{ flexGrow: 1 }}>
                    <CardContent sx={{ p: 2.6 }}>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.6 }}>
                        <WarningAmberRoundedIcon sx={{ color: "warning.main", fontSize: 20 }} />
                        <Typography variant="h6">Stock bajo</Typography>
                      </Stack>
                      {data.lowStock.length === 0 ? (
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          Todo el catálogo tiene existencias suficientes.
                        </Typography>
                      ) : (
                        <Stack spacing={1.2}>
                          {data.lowStock.map((cheese) => (
                            <Stack
                              key={cheese._id}
                              direction="row"
                              alignItems="center"
                              spacing={1.4}
                            >
                              <Box
                                component="img"
                                src={cheese.image}
                                alt={cheese.name}
                                sx={{
                                  width: 38,
                                  height: 38,
                                  borderRadius: 2,
                                  objectFit: "cover",
                                }}
                              />
                              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                <Typography
                                  sx={{
                                    fontSize: "0.82rem",
                                    fontWeight: 700,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {cheese.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                  {cheese.stock} unidades
                                </Typography>
                              </Box>
                              <Chip
                                label={cheese.stock === 0 ? "Agotado" : "Bajo"}
                                size="small"
                                sx={{
                                  bgcolor: cheese.stock === 0 ? "#F3DFDB" : "#F7EBCF",
                                  color: cheese.stock === 0 ? "#8E3A30" : "#9B7220",
                                  fontWeight: 800,
                                  fontSize: "0.66rem",
                                }}
                              />
                            </Stack>
                          ))}
                          <Button
                            size="small"
                            sx={{ mt: 0.5, alignSelf: "flex-start" }}
                            onClick={() => navigate("/admin/catalogo")}
                          >
                            Gestionar catálogo
                          </Button>
                        </Stack>
                      )}
                    </CardContent>
                  </Card>
                </Stack>
              </Grid>
            </Grid>
          </>
        )
      )}
    </Box>
  );
}
