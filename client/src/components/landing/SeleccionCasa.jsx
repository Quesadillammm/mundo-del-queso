import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { cheesesApi } from "../../api/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import SectionHeading from "../SectionHeading.jsx";
import CheeseCard from "../ui/CheeseCard.jsx";

export default function SeleccionCasa() {
  const [cheeses, setCheeses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    cheesesApi
      .list({ featured: true, sort: "newest" })
      .then((data) => {
        if (active) setCheeses(data.cheeses.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const goCatalog = () =>
    navigate(user ? (user.role === "admin" ? "/admin/catalogo" : "/panel/catalogo") : "/registro");

  return (
    <Box sx={{ py: { xs: 9, md: 13 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ md: "flex-end" }}
          justifyContent="space-between"
          gap={3}
          sx={{ mb: 5 }}
        >
          <SectionHeading
            eyebrow="Selección de la casa"
            title="Los imprescindibles"
            accent="del mes"
            description="Nuestros maestros queseros eligen cada mes una pequeña colección. Estos son los quesos que hoy no pueden faltar en tu mesa."
          />
          <Button
            variant="outlined"
            onClick={goCatalog}
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ flexShrink: 0 }}
          >
            Ver toda la colección
          </Button>
        </Stack>

        <Grid container spacing={2.5}>
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <Skeleton variant="rounded" height={430} sx={{ borderRadius: 4 }} />
                </Grid>
              ))
            : cheeses.map((cheese) => (
                <Grid key={cheese._id} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <CheeseCard cheese={cheese} onOpen={goCatalog} />
                </Grid>
              ))}
        </Grid>

        {!loading && cheeses.length === 0 && (
          <Typography sx={{ color: "text.secondary", textAlign: "center", py: 6 }}>
            Estamos afinando la selección del mes. Vuelve pronto.
          </Typography>
        )}
      </Container>
    </Box>
  );
}
