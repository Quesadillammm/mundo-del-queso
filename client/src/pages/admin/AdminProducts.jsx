import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  Stack,
  Switch,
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
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { cheesesApi } from "../../api/index.js";
import { apiError } from "../../api/http.js";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { CategoryChip } from "../../components/ui/Chips.jsx";
import { categoryLabel, cop, milkLabel } from "../../utils/format.js";

const categories = ["fresco", "semimadurado", "madurado", "azul"];
const milks = ["vaca", "oveja", "cabra", "bufala", "mixta"];

const emptyForm = {
  name: "",
  category: "madurado",
  milk: "vaca",
  origin: "",
  price: "",
  weight: "250 g",
  intensity: 3,
  description: "",
  image: "/images/producto-manchego.jpg",
  stock: "",
  featured: false,
  pairings: "",
};

const imagePresets = [
  "/images/producto-manchego.jpg",
  "/images/producto-brie.jpg",
  "/images/producto-roquefort.jpg",
  "/images/producto-burrata.jpg",
  "/images/producto-gouda.jpg",
  "/images/producto-parmigiano.jpg",
  "/images/producto-cabrales.jpg",
  "/images/producto-mozzarella.jpg",
  "/images/producto-comte.jpg",
  "/images/producto-cabra.jpg",
  "/images/producto-idiazabal.jpg",
  "/images/producto-camembert.jpg",
];

function ProductDialog({ open, initial, onClose, onSaved }) {
  const { notify } = useFeedback();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setForm({
        name: initial.name,
        category: initial.category,
        milk: initial.milk,
        origin: initial.origin,
        price: String(initial.price),
        weight: initial.weight,
        intensity: initial.intensity,
        description: initial.description,
        image: initial.image,
        stock: String(initial.stock),
        featured: Boolean(initial.featured),
        pairings: (initial.pairings || []).join(", "),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
    setServerError("");
  }, [open, initial]);

  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Indica el nombre del queso";
    if (form.origin.trim().length < 2) next.origin = "Indica el origen";
    if (!(Number(form.price) > 0)) next.price = "Introduce un precio válido";
    if (form.stock === "" || Number(form.stock) < 0) next.stock = "Indica el stock";
    if (form.description.trim().length < 20) {
      next.description = "Describe el queso con al menos 20 caracteres";
    }
    if (!form.image.trim()) next.image = "Selecciona o pega una imagen";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setSaving(true);
    setServerError("");
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      intensity: Number(form.intensity),
      pairings: form.pairings,
    };
    try {
      if (initial) {
        await cheesesApi.update(initial._id, payload);
        notify("Queso actualizado correctamente");
      } else {
        await cheesesApi.create(payload);
        notify("Queso añadido al catálogo");
      }
      onSaved();
      onClose();
    } catch (error) {
      const parsed = apiError(error, "No se pudo guardar el queso");
      setServerError(parsed.message);
      setErrors((current) => ({ ...current, ...parsed.errors }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={saving ? undefined : onClose}
      maxWidth="md"
      fullWidth
      scroll="paper"
    >
      <DialogTitle>{initial ? "Editar queso" : "Nuevo queso"}</DialogTitle>
      <DialogContent dividers>
        {serverError && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
            {serverError}
          </Alert>
        )}

        <Grid container spacing={2.2} sx={{ mt: 0.2 }}>
          <Grid size={{ xs: 12, sm: 7 }}>
            <Stack spacing={2.2}>
              <TextField
                label="Nombre del queso"
                fullWidth
                value={form.name}
                onChange={update("name")}
                error={Boolean(errors.name)}
                helperText={errors.name}
                placeholder="Manchego curado D.O."
              />
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <FormControl fullWidth>
                  <InputLabel>Categoría</InputLabel>
                  <Select
                    label="Categoría"
                    value={form.category}
                    onChange={update("category")}
                  >
                    {categories.map((category) => (
                      <MenuItem key={category} value={category}>
                        {categoryLabel[category]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel>Tipo de leche</InputLabel>
                  <Select label="Tipo de leche" value={form.milk} onChange={update("milk")}>
                    {milks.map((milk) => (
                      <MenuItem key={milk} value={milk}>
                        {milkLabel[milk]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label="Origen"
                  fullWidth
                  value={form.origin}
                  onChange={update("origin")}
                  error={Boolean(errors.origin)}
                  helperText={errors.origin}
                  placeholder="La Mancha, España"
                />
                <TextField
                  label="Formato"
                  fullWidth
                  value={form.weight}
                  onChange={update("weight")}
                  placeholder="250 g"
                />
              </Stack>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label="Precio (COP)"
                  type="number"
                  fullWidth
                  value={form.price}
                  onChange={update("price")}
                  error={Boolean(errors.price)}
                  helperText={errors.price}
                  inputProps={{ min: 0, step: "500" }}
                />
                <TextField
                  label="Stock (unidades)"
                  type="number"
                  fullWidth
                  value={form.stock}
                  onChange={update("stock")}
                  error={Boolean(errors.stock)}
                  helperText={errors.stock}
                  inputProps={{ min: 0, step: 1 }}
                />
              </Stack>
              <Box>
                <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 700 }}>
                  Intensidad de sabor
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Slider
                    value={form.intensity}
                    onChange={(_, value) =>
                      setForm((current) => ({ ...current, intensity: value }))
                    }
                    min={1}
                    max={5}
                    step={1}
                    marks
                    valueLabelDisplay="auto"
                    sx={{ maxWidth: 260 }}
                  />
                  <Typography sx={{ fontWeight: 800 }}>{form.intensity}/5</Typography>
                </Stack>
              </Box>
              <TextField
                label="Descripción"
                fullWidth
                multiline
                minRows={4}
                value={form.description}
                onChange={update("description")}
                error={Boolean(errors.description)}
                helperText={errors.description}
                placeholder="Textura, aromas, curación y notas de cata…"
              />
              <TextField
                label="Maridajes recomendados"
                fullWidth
                value={form.pairings}
                onChange={update("pairings")}
                helperText="Separa los maridajes con comas (máximo 6)"
                placeholder="Rioja reserva, Membrillo, Almendras"
              />
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 5 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "#FBF5EA",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography sx={{ fontWeight: 800, fontSize: "0.85rem", mb: 1.2 }}>
                Imagen del queso
              </Typography>
              <Box
                component="img"
                src={form.image}
                alt="Vista previa"
                onError={(event) => {
                  event.currentTarget.src = "/images/tabla.jpg";
                }}
                sx={{
                  width: "100%",
                  height: 190,
                  objectFit: "cover",
                  borderRadius: 2.5,
                  mb: 1.5,
                  bgcolor: "#EFE5D2",
                }}
              />
              <TextField
                label="Ruta o URL de imagen"
                fullWidth
                size="small"
                value={form.image}
                onChange={update("image")}
                error={Boolean(errors.image)}
                helperText={errors.image}
              />
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", display: "block", mt: 1.6, mb: 1 }}
              >
                O elige una de la galería
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0.8 }}>
                {imagePresets.map((image) => (
                  <Box
                    key={image}
                    component="img"
                    src={image}
                    alt="Opción de imagen"
                    onClick={() => setForm((current) => ({ ...current, image }))}
                    sx={{
                      width: "100%",
                      aspectRatio: "1",
                      objectFit: "cover",
                      borderRadius: 2,
                      cursor: "pointer",
                      outline: form.image === image ? "3px solid" : "none",
                      outlineColor: "secondary.main",
                      opacity: form.image === image ? 1 : 0.85,
                      "&:hover": { opacity: 1 },
                    }}
                  />
                ))}
              </Box>
            </Box>

            <FormControlLabel
              sx={{ mt: 2 }}
              control={
                <Switch checked={form.featured} onChange={update("featured")} />
              }
              label={
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.86rem" }}>
                    Destacar en la portada
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    Aparecerá en la selección de la casa
                  </Typography>
                </Box>
              }
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2.2 }}>
        <Button onClick={onClose} color="inherit" disabled={saving}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={submit} disabled={saving}>
          {saving ? "Guardando…" : initial ? "Guardar cambios" : "Añadir al catálogo"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function AdminProducts() {
  const { notify } = useFeedback();
  const [searchParams, setSearchParams] = useSearchParams();
  const [cheeses, setCheeses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todas");
  const [sort, setSort] = useState("newest");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await cheesesApi.list({
        q: search || undefined,
        category: category !== "todas" ? category : undefined,
        sort,
      });
      setCheeses(data.cheeses);
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(load, search ? 350 : 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, sort]);

  useEffect(() => {
    if (searchParams.get("nuevo") === "1") {
      setEditing(null);
      setDialogOpen(true);
      setSearchParams({}, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      const data = await cheesesApi.remove(toDelete._id);
      notify(data.message);
      setToDelete(null);
      load();
    } catch (error) {
      notify(apiError(error).message, "error");
    } finally {
      setDeleting(false);
    }
  };

  const inventoryValue = cheeses.reduce(
    (sum, cheese) => sum + cheese.price * cheese.stock,
    0
  );

  return (
    <Box>
      <PageHeader
        eyebrow="Gestión de catálogo"
        title="Quesos de la casa"
        subtitle={`${cheeses.length} referencias · valor del inventario ${cop(inventoryValue)}`}
        action={
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => {
              setEditing(null);
              setDialogOpen(true);
            }}
          >
            Nuevo queso
          </Button>
        }
      />

      <Card>
        <Box sx={{ p: 2.4 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            alignItems={{ md: "center" }}
          >
            <TextField
              placeholder="Buscar por nombre, origen…"
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              InputProps={{
                startAdornment: <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} />,
              }}
              sx={{ minWidth: { md: 280 } }}
            />
            <Stack direction="row" spacing={0.8} flexWrap="wrap" sx={{ flexGrow: 1 }}>
              {["todas", ...categories].map((item) => (
                <Chip
                  key={item}
                  label={item === "todas" ? "Todas" : categoryLabel[item]}
                  onClick={() => setCategory(item)}
                  sx={{
                    bgcolor: category === item ? "primary.main" : "#F6EDDF",
                    color: category === item ? "#FFF6E6" : "text.secondary",
                    fontWeight: 700,
                    "&:hover": { bgcolor: category === item ? "primary.dark" : "#F0E3CE" },
                  }}
                />
              ))}
            </Stack>
            <FormControl size="small" sx={{ minWidth: 170 }}>
              <InputLabel>Ordenar</InputLabel>
              <Select label="Ordenar" value={sort} onChange={(event) => setSort(event.target.value)}>
                <MenuItem value="newest">Más recientes</MenuItem>
                <MenuItem value="price_asc">Precio: menor</MenuItem>
                <MenuItem value="price_desc">Precio: mayor</MenuItem>
                <MenuItem value="name_asc">Nombre A-Z</MenuItem>
                <MenuItem value="intensity_desc">Intensidad</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 850 }}>
            <TableHead>
              <TableRow>
                <TableCell>Queso</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Leche</TableCell>
                <TableCell align="right">Precio</TableCell>
                <TableCell align="right">Stock</TableCell>
                <TableCell align="center">Portada</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cheeses.map((cheese) => (
                <TableRow key={cheese._id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        component="img"
                        src={cheese.image}
                        alt={cheese.name}
                        sx={{ width: 46, height: 46, borderRadius: 2, objectFit: "cover" }}
                      />
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: "0.88rem" }}>
                          {cheese.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          {cheese.origin}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <CategoryChip category={cheese.category} />
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.84rem", color: "text.secondary" }}>
                      {milkLabel[cheese.milk]}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontWeight: 800, fontSize: "0.86rem" }}>
                      {cop(cheese.price)}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      {cheese.weight}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Chip
                      size="small"
                      label={cheese.stock}
                      sx={{
                        fontWeight: 800,
                        bgcolor:
                          cheese.stock === 0
                            ? "#F3DFDB"
                            : cheese.stock <= 8
                              ? "#F7EBCF"
                              : "#E3EEDA",
                        color:
                          cheese.stock === 0
                            ? "#8E3A30"
                            : cheese.stock <= 8
                              ? "#9B7220"
                              : "#4E6B3C",
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    {cheese.featured ? (
                      <StarRoundedIcon sx={{ color: "secondary.main", fontSize: 20 }} />
                    ) : (
                      <Typography sx={{ color: "text.disabled" }}>—</Typography>
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Editar">
                      <IconButton
                        size="small"
                        onClick={() => {
                          setEditing(cheese);
                          setDialogOpen(true);
                        }}
                      >
                        <EditRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton size="small" color="error" onClick={() => setToDelete(cheese)}>
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {!loading && cheeses.length === 0 && (
          <Box sx={{ p: 2.5 }}>
            <EmptyState
              icon={<SearchRoundedIcon />}
              title="No encontramos quesos"
              description="Prueba con otra búsqueda o añade una nueva referencia al catálogo."
              actionLabel="Añadir queso"
              onAction={() => {
                setEditing(null);
                setDialogOpen(true);
              }}
            />
          </Box>
        )}
      </Card>

      <ProductDialog
        open={dialogOpen}
        initial={editing}
        onClose={() => setDialogOpen(false)}
        onSaved={load}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar queso"
        message={`¿Seguro que quieres eliminar "${toDelete?.name}" del catálogo? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        loading={deleting}
        onClose={() => setToDelete(null)}
        onConfirm={remove}
      />
    </Box>
  );
}
