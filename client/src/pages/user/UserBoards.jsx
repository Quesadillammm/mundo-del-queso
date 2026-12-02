import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import WineBarRoundedIcon from "@mui/icons-material/WineBarRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import { boardsApi, cheesesApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import CheckoutDialog from "../../components/ui/CheckoutDialog.jsx";
import { CategoryChip } from "../../components/ui/Chips.jsx";
import {
  cop,
  FREE_SHIPPING_FROM,
  SHIPPING_COST,
  portionFactor,
  portionLabel,
} from "../../utils/format.js";

const portions = ["pequena", "media", "grande"];
const MAX_CHEESES = 8;

const emptyForm = { name: "", occasion: "Reunión", notes: "" };

export default function UserBoards() {
  const { notify } = useFeedback();
  const navigate = useNavigate();
  const builderRef = useRef(null);

  const [cheeses, setCheeses] = useState([]);
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState(emptyForm);
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [checkoutBoard, setCheckoutBoard] = useState(null);

  const load = async () => {
    try {
      const [boardsData, cheesesData] = await Promise.all([
        boardsApi.list(),
        cheesesApi.list({ sort: "name_asc" }),
      ]);
      setBoards(boardsData.boards);
      setCheeses(cheesesData.cheeses);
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

  const selectedIds = useMemo(
    () => new Set(items.map((item) => item.cheeseId)),
    [items]
  );

  const filteredCheeses = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return cheeses;
    return cheeses.filter((cheese) =>
      [cheese.name, cheese.origin, cheese.category]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [cheeses, search]);

  const total = useMemo(
    () =>
      Math.round(
        items.reduce(
          (sum, item) =>
            sum + (item.cheese?.price || 0) * (portionFactor[item.portion] || 1),
          0
        ) * 100
      ) / 100,
    [items]
  );

  const resetBuilder = () => {
    setForm(emptyForm);
    setItems([]);
    setEditingId(null);
    setErrors({});
    setSearch("");
  };

  const toggleCheese = (cheese) => {
    if (selectedIds.has(cheese._id)) {
      setItems((current) => current.filter((item) => item.cheeseId !== cheese._id));
      setErrors((current) => ({ ...current, items: undefined }));
      return;
    }
    if (items.length >= MAX_CHEESES) {
      notify(`Una tabla puede tener como máximo ${MAX_CHEESES} quesos`, "warning");
      return;
    }
    setItems((current) => [
      ...current,
      { cheeseId: cheese._id, cheese, portion: "media" },
    ]);
    setErrors((current) => ({ ...current, items: undefined }));
  };

  const setPortion = (cheeseId, portion) => {
    setItems((current) =>
      current.map((item) => (item.cheeseId === cheeseId ? { ...item, portion } : item))
    );
  };

  const removeItem = (cheeseId) => {
    setItems((current) => current.filter((item) => item.cheeseId !== cheeseId));
  };

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Ponle un nombre a tu tabla";
    if (items.length < 2) next.items = "Selecciona al menos 2 quesos";
    if (items.length > MAX_CHEESES) {
      next.items = `Máximo ${MAX_CHEESES} quesos por tabla`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const save = async () => {
    if (!validate()) return;
    setSaving(true);
    const payload = {
      name: form.name.trim(),
      occasion: form.occasion.trim() || "Reunión",
      notes: form.notes.trim(),
      items: items.map((item) => ({ cheese: item.cheeseId, portion: item.portion })),
    };
    try {
      if (editingId) {
        const data = await boardsApi.update(editingId, payload);
        notify(data.message || "Tabla actualizada");
      } else {
        const data = await boardsApi.create(payload);
        notify(data.message || "Tabla guardada");
      }
      resetBuilder();
      setLoading(true);
      await load();
    } catch (error) {
      const parsed = apiError(error, "No se pudo guardar la tabla");
      notify(parsed.message, "error");
      setErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setSaving(false);
    }
  };

  const editBoard = (board) => {
    setForm({
      name: board.name,
      occasion: board.occasion || "Reunión",
      notes: board.notes || "",
    });
    setItems(
      board.items
        .filter((item) => item.cheese)
        .map((item) => ({
          cheeseId: item.cheese._id,
          cheese: item.cheese,
          portion: item.portion,
        }))
    );
    setEditingId(board._id);
    setErrors({});
    builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      const data = await boardsApi.remove(toDelete._id);
      notify(data.message || "Tabla eliminada");
      if (editingId === toDelete._id) resetBuilder();
      setToDelete(null);
      await load();
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setDeleting(false);
    }
  };

  const checkoutTotals = useMemo(() => {
    const subtotal = checkoutBoard?.totalPrice || 0;
    const shipping = subtotal >= FREE_SHIPPING_FROM || subtotal === 0 ? 0 : SHIPPING_COST;
    return {
      subtotal,
      shipping,
      total: Math.round((subtotal + shipping) * 100) / 100,
    };
  }, [checkoutBoard]);

  return (
    <Box>
      <PageHeader
        eyebrow="El arte de combinar"
        title="Mis tablas de queso"
        subtitle="Diseña combinaciones con las porciones justas, guárdalas y pídelas cuando llegue la ocasión."
        action={
          <Button
            variant="outlined"
            startIcon={<AutoAwesomeRoundedIcon />}
            onClick={() => {
              resetBuilder();
              builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Nueva tabla
          </Button>
        }
      />

      <Card ref={builderRef} sx={{ mb: 4, scrollMarginTop: 100 }}>
        <CardContent sx={{ p: { xs: 2.4, md: 3.2 } }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ sm: "center" }}
            spacing={1.5}
            sx={{ mb: 2.5 }}
          >
            <Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <WineBarRoundedIcon sx={{ color: "primary.main" }} />
                <Typography variant="h6">
                  {editingId ? "Editar tabla" : "Diseña tu tabla"}
                </Typography>
                {editingId && (
                  <Chip
                    size="small"
                    label="Editando"
                    sx={{ bgcolor: "#F7EBCF", color: "#8A6118" }}
                  />
                )}
              </Stack>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Entre 2 y {MAX_CHEESES} quesos · elige la porción de cada uno
              </Typography>
            </Box>
            {editingId && (
              <Button
                size="small"
                color="inherit"
                startIcon={<CloseRoundedIcon />}
                onClick={resetBuilder}
              >
                Cancelar edición
              </Button>
            )}
          </Stack>

          <Grid container spacing={2.2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Nombre de la tabla"
                fullWidth
                value={form.name}
                onChange={update("name")}
                error={Boolean(errors.name)}
                helperText={errors.name}
                placeholder="Noche de vinos y azules"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Ocasión"
                fullWidth
                value={form.occasion}
                onChange={update("occasion")}
                placeholder="Cena con amigos, picnic, regalo…"
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Notas para el maestro quesero"
                fullWidth
                multiline
                minRows={2}
                value={form.notes}
                onChange={update("notes")}
                placeholder="Sin lactosa, cortar fino, incluir membrillo…"
                helperText="Opcional · máximo 400 caracteres"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 2.8 }} />

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 1.4 }}
              >
                <Typography sx={{ fontWeight: 800, fontSize: "0.92rem" }}>
                  Quesos elegidos
                </Typography>
                <Chip
                  size="small"
                  label={`${items.length} / ${MAX_CHEESES}`}
                  sx={{ bgcolor: "#F2E7D4", color: "primary.main", fontWeight: 800 }}
                />
              </Stack>

              {errors.items && (
                <Typography
                  variant="caption"
                  sx={{ color: "error.main", display: "block", mb: 1 }}
                >
                  {errors.items}
                </Typography>
              )}

              {items.length === 0 ? (
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: "1px dashed",
                    borderColor: "divider",
                    bgcolor: "rgba(255,253,247,0.6)",
                    textAlign: "center",
                  }}
                >
                  <RestaurantRoundedIcon sx={{ color: "text.disabled", mb: 1 }} />
                  <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>
                    Tu tabla está vacía
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    Añade quesos desde el selector de la derecha para empezar.
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={1.1}>
                  {items.map((item) => {
                    const cheese = item.cheese;
                    const linePrice =
                      (cheese?.price || 0) * (portionFactor[item.portion] || 1);
                    return (
                      <Box
                        key={item.cheeseId}
                        sx={{
                          display: "flex",
                          gap: 1.4,
                          p: 1.2,
                          borderRadius: 3,
                          bgcolor: "#FBF5EA",
                          border: "1px solid",
                          borderColor: "divider",
                          alignItems: "center",
                          flexWrap: { xs: "wrap", sm: "nowrap" },
                        }}
                      >
                        <Box
                          component="img"
                          src={cheese?.image || "/images/tabla.jpg"}
                          alt={cheese?.name || "Queso"}
                          sx={{
                            width: 50,
                            height: 50,
                            borderRadius: 2,
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <Box sx={{ flexGrow: 1, minWidth: 120 }}>
                          <Typography sx={{ fontWeight: 700, fontSize: "0.86rem" }}>
                            {cheese?.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary" }}>
                            {cop(cheese?.price || 0)} base
                          </Typography>
                        </Box>
                        <FormControl size="small" sx={{ minWidth: 132 }}>
                          <Select
                            value={item.portion}
                            onChange={(event) =>
                              setPortion(item.cheeseId, event.target.value)
                            }
                            sx={{ bgcolor: "#FFFDF8" }}
                          >
                            {portions.map((portion) => (
                              <MenuItem key={portion} value={portion}>
                                {portionLabel[portion]}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                        <Typography
                          sx={{ fontWeight: 800, fontSize: "0.88rem", minWidth: 62, textAlign: "right" }}
                        >
                          {cop(linePrice)}
                        </Typography>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => removeItem(item.cheeseId)}
                          aria-label={`Quitar ${cheese?.name}`}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    );
                  })}
                </Stack>
              )}
            </Grid>

            <Grid size={{ xs: 12, lg: 5 }}>
              <Typography sx={{ fontWeight: 800, fontSize: "0.92rem", mb: 1.4 }}>
                Añadir quesos
              </Typography>
              <TextField
                placeholder="Buscar queso…"
                size="small"
                fullWidth
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                InputProps={{
                  startAdornment: (
                    <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} />
                  ),
                }}
              />
              <Box
                sx={{
                  mt: 1.2,
                  maxHeight: 372,
                  overflowY: "auto",
                  pr: 0.5,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3,
                  bgcolor: "#FFFDF8",
                }}
              >
                {filteredCheeses.length === 0 ? (
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", p: 2, textAlign: "center" }}
                  >
                    No hay quesos que coincidan con la búsqueda.
                  </Typography>
                ) : (
                  filteredCheeses.map((cheese) => {
                    const selected = selectedIds.has(cheese._id);
                    const limitReached = !selected && items.length >= MAX_CHEESES;
                    return (
                      <Stack
                        key={cheese._id}
                        direction="row"
                        spacing={1.2}
                        alignItems="center"
                        sx={{
                          px: 1.2,
                          py: 1,
                          borderBottom: "1px solid",
                          borderColor: "rgba(43,28,20,0.06)",
                          "&:last-of-type": { borderBottom: "none" },
                          bgcolor: selected ? "rgba(199,154,75,0.08)" : "transparent",
                        }}
                      >
                        <Box
                          component="img"
                          src={cheese.image}
                          alt={cheese.name}
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 1.5,
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.82rem",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {cheese.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary" }}>
                            {cop(cheese.price)}
                          </Typography>
                        </Box>
                        {selected ? (
                          <CategoryChip category={cheese.category} />
                        ) : null}
                        <Tooltip
                          title={
                            selected
                              ? "Quitar de la tabla"
                              : limitReached
                                ? "Máximo alcanzado"
                                : "Añadir a la tabla"
                          }
                        >
                          <span>
                            <IconButton
                              size="small"
                              disabled={limitReached}
                              onClick={() => toggleCheese(cheese)}
                              aria-label={
                                selected
                                  ? `Quitar ${cheese.name} de la tabla`
                                  : `Añadir ${cheese.name} a la tabla`
                              }                              sx={{
                                bgcolor: selected ? "success.main" : "primary.main",
                                color: "#FFF6E6",
                                "&:hover": {
                                  bgcolor: selected ? "success.dark" : "primary.dark",
                                },
                                "&.Mui-disabled": { bgcolor: "#EFE5D2", color: "#B4A48F" },
                              }}
                            >
                              {selected ? (
                                <CheckRoundedIcon fontSize="small" />
                              ) : (
                                <AddRoundedIcon fontSize="small" />
                              )}
                            </IconButton>
                          </span>
                        </Tooltip>
                      </Stack>
                    );
                  })
                )}
              </Box>
            </Grid>
          </Grid>

          <Box
            sx={{
              mt: 2.8,
              p: 2.2,
              borderRadius: 3,
              bgcolor: "#F7EFE1",
              border: "1px solid",
              borderColor: "divider",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { sm: "center" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Precio orientativo de la tabla
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                  fontSize: "1.9rem",
                  fontWeight: 700,
                  lineHeight: 1.1,
                }}
              >
                {cop(total)}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                El importe final se confirma al tramitar el pedido
              </Typography>
            </Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} sx={{ width: { xs: "100%", sm: "auto" } }}>
              <Button onClick={resetBuilder} color="inherit" disabled={saving}>
                Limpiar
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={save}
                disabled={saving}
                startIcon={<WineBarRoundedIcon />}
              >
                {saving
                  ? "Guardando…"
                  : editingId
                    ? "Guardar cambios"
                    : "Guardar tabla"}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={1}
        sx={{ mb: 2 }}
      >
        <Box>
          <Typography variant="h5">Tus tablas guardadas</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {loading
              ? "Cargando tus combinaciones…"
              : `${boards.length} ${boards.length === 1 ? "tabla lista" : "tablas listas"} para pedir`}
          </Typography>
        </Box>
      </Stack>

      {loading ? (
        <Grid container spacing={2.5}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Grid key={index} size={{ xs: 12, md: 6, lg: 4 }}>
              <Skeleton variant="rounded" height={260} sx={{ borderRadius: 4 }} />
            </Grid>
          ))}
        </Grid>
      ) : boards.length === 0 ? (
        <EmptyState
          icon={<WineBarRoundedIcon />}
          title="Todavía no tienes tablas guardadas"
          description="Crea tu primera combinación con al menos dos quesos y guárdala para pedirla cuando quieras."
          actionLabel="Empezar una tabla"
          onAction={() => {
            resetBuilder();
            builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
      ) : (
        <Grid container spacing={2.5}>
          {boards.map((board) => (
            <Grid key={board._id} size={{ xs: 12, md: 6, lg: 4 }}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <Box sx={{ display: "flex", gap: 0.4, p: 0.8, bgcolor: "#F2E7D4" }}>
                  {board.items.slice(0, 4).map((item, index) => (
                    <Box
                      key={`${board._id}-${index}`}
                      component="img"
                      src={item.cheese?.image || "/images/tabla.jpg"}
                      alt={item.cheese?.name || "Queso"}
                      sx={{
                        flex: 1,
                        minWidth: 0,
                        height: 82,
                        objectFit: "cover",
                        borderRadius: 1.5,
                      }}
                    />
                  ))}
                </Box>
                <CardContent
                  sx={{ p: 2.4, display: "flex", flexDirection: "column", flexGrow: 1 }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    spacing={1}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                          fontSize: "1.45rem",
                          fontWeight: 700,
                          lineHeight: 1.12,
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

                  {board.notes && (
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        fontSize: "0.82rem",
                        mt: 1.2,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {board.notes}
                    </Typography>
                  )}

                  <Stack direction="row" flexWrap="wrap" gap={0.6} sx={{ mt: 1.6 }}>
                    {board.items.map((item, index) => (
                      <Chip
                        key={`${board._id}-name-${index}`}
                        size="small"
                        label={`${item.cheese?.name || "Queso"} · ${portionLabel[item.portion]}`}
                        sx={{
                          bgcolor: "#F6EDDF",
                          color: "text.secondary",
                          fontSize: "0.66rem",
                          maxWidth: "100%",
                        }}
                      />
                    ))}
                  </Stack>

                  <Stack direction="row" spacing={0.8} sx={{ mt: "auto", pt: 2.2 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="small"
                      startIcon={<ShoppingBagRoundedIcon />}
                      onClick={() => setCheckoutBoard(board)}
                      sx={{ px: 1.6 }}
                    >
                      Pedir tabla
                    </Button>
                    <Tooltip title="Editar tabla">
                      <IconButton
                        size="small"
                        onClick={() => editBoard(board)}
                        sx={{ border: "1px solid", borderColor: "divider" }}
                      >
                        <EditRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar tabla">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setToDelete(board)}
                        sx={{ border: "1px solid", borderColor: "divider" }}
                      >
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar tabla"
        message={`¿Seguro que quieres eliminar la tabla "${toDelete?.name}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        loading={deleting}
        onClose={() => setToDelete(null)}
        onConfirm={remove}
      />

      <CheckoutDialog
        open={Boolean(checkoutBoard)}
        onClose={() => setCheckoutBoard(null)}
        payload={{ boardIds: checkoutBoard ? [checkoutBoard._id] : [] }}
        lines={
          checkoutBoard
            ? [
                {
                  name: `Tabla "${checkoutBoard.name}"`,
                  price: checkoutBoard.totalPrice,
                },
              ]
            : []
        }
        subtotal={checkoutTotals.subtotal}
        shipping={checkoutTotals.shipping}
        total={checkoutTotals.total}
        onSuccess={() => {
          setCheckoutBoard(null);
          navigate("/panel/pedidos");
        }}
      />
    </Box>
  );
}
