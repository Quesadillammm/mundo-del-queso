import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import LocalOfferRoundedIcon from "@mui/icons-material/LocalOfferRounded";
import { cheesesApi } from "../../api/index.js";
import { useCart } from "../../context/CartContext.jsx";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import CheeseCard from "../../components/ui/CheeseCard.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { categoryLabel, cop, milkLabel } from "../../utils/format.js";

const categories = ["fresco", "semimadurado", "madurado", "azul"];
const milks = ["vaca", "oveja", "cabra", "bufala", "mixta"];

const sortOptions = [
  { value: "newest", label: "Recién llegados" },
  { value: "price_asc", label: "Precio: menor" },
  { value: "price_desc", label: "Precio: mayor" },
  { value: "name_asc", label: "Nombre A-Z" },
  { value: "intensity_desc", label: "Más intensos" },
];

export default function UserCatalog() {
  const { add } = useCart();
  const { notify } = useFeedback();
  const [cheeses, setCheeses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todas");
  const [milk, setMilk] = useState("todas");
  const [sort, setSort] = useState("newest");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await cheesesApi.list({
          q: search.trim() || undefined,
          category: category !== "todas" ? category : undefined,
          milk: milk !== "todas" ? milk : undefined,
          sort,
        });
        if (active) setCheeses(data.cheeses);
      } catch (err) {
        if (active) {
          setError(
            err?.response?.data?.message || "No se pudo cargar el catálogo de quesos"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    const timer = setTimeout(load, search ? 320 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, category, milk, sort]);

  const visible = useMemo(
    () => (onlyAvailable ? cheeses.filter((cheese) => cheese.stock > 0) : cheeses),
    [cheeses, onlyAvailable]
  );

  const priceRange = useMemo(() => {
    if (visible.length === 0) return null;
    const prices = visible.map((cheese) => cheese.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [visible]);

  const resetFilters = () => {
    setSearch("");
    setCategory("todas");
    setMilk("todas");
    setSort("newest");
    setOnlyAvailable(false);
  };

  const handleAdd = (cheese) => {
    add(cheese, 1);
    notify(`${cheese.name} añadido a tu cesta`);
  };

  return (
    <Box>
      <PageHeader
        eyebrow="La despensa"
        title="Catálogo de quesos"
        subtitle="Frescos, semicurados, curados y azules de pequeñas queserías. Encuentra el queso que encaja con tu momento."
        action={
          priceRange && (
            <Card sx={{ px: 2.4, py: 1.6, bgcolor: "#FBF5EA" }}>
              <Stack direction="row" spacing={1.4} alignItems="center">
                <LocalOfferRoundedIcon sx={{ color: "secondary.dark" }} />
                <Box>
                  <Typography variant="overline" sx={{ color: "text.secondary" }}>
                    Precios
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: "0.92rem" }}>
                    {cop(priceRange.min)} — {cop(priceRange.max)}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          )
        }
      />

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: { xs: 2.2, md: 2.6 } }}>
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={1.6}
            alignItems={{ lg: "center" }}
          >
            <TextField
              placeholder="Buscar por nombre, origen, notas…"
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              InputProps={{
                startAdornment: (
                  <SearchRoundedIcon sx={{ mr: 1, color: "text.secondary" }} />
                ),
              }}
              sx={{ minWidth: { lg: 300 } }}
            />

            <Stack direction="row" spacing={0.7} flexWrap="wrap" sx={{ flexGrow: 1 }}>
              {["todas", ...categories].map((item) => (
                <Chip
                  key={item}
                  label={item === "todas" ? "Todas" : categoryLabel[item]}
                  onClick={() => setCategory(item)}
                  sx={{
                    bgcolor: category === item ? "primary.main" : "#F6EDDF",
                    color: category === item ? "#FFF6E6" : "text.secondary",
                    fontWeight: 700,
                    "&:hover": {
                      bgcolor: category === item ? "primary.dark" : "#F0E3CE",
                    },
                  }}
                />
              ))}
            </Stack>

            <Stack direction="row" spacing={1.2} alignItems="center">
              <FormControl size="small" sx={{ minWidth: 155 }}>
                <InputLabel>Leche</InputLabel>
                <Select
                  label="Leche"
                  value={milk}
                  onChange={(event) => setMilk(event.target.value)}
                >
                  <MenuItem value="todas">Cualquier leche</MenuItem>
                  {milks.map((item) => (
                    <MenuItem key={item} value={item}>
                      {milkLabel[item]}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 175 }}>
                <InputLabel>Ordenar</InputLabel>
                <Select
                  label="Ordenar"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  {sortOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ sm: "center" }}
            spacing={1}
            sx={{ mt: 1.8 }}
          >
            <FormControlLabel
              control={
                <Switch
                  size="small"
                  checked={onlyAvailable}
                  onChange={(event) => setOnlyAvailable(event.target.checked)}
                />
              }
              label={
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Mostrar solo quesos disponibles
                </Typography>
              }
            />
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {loading
                ? "Buscando en la quesería…"
                : `${visible.length} ${visible.length === 1 ? "queso" : "quesos"} en la selección`}
            </Typography>
          </Stack>
        </CardContent>
      </Card>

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

      {loading ? (
        <Grid container spacing={2.5}>
          {Array.from({ length: 8 }).map((_, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
              <Skeleton variant="rounded" height={380} sx={{ borderRadius: 4 }} />
            </Grid>
          ))}
        </Grid>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<StorefrontRoundedIcon />}
          title="No hay quesos con estos filtros"
          description="La quesería cambia cada temporada. Prueba a ampliar la búsqueda o restablecer los filtros."
          actionLabel="Restablecer filtros"
          onAction={resetFilters}
        />
      ) : (
        <Grid container spacing={2.5}>
          {visible.map((cheese) => (
            <Grid key={cheese._id} size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
              <CheeseCard cheese={cheese} onAdd={handleAdd} addLabel="Añadir" />
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && visible.length > 0 && (
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button variant="outlined" onClick={resetFilters}>
            Limpiar filtros
          </Button>
        </Box>
      )}
    </Box>
  );
}
