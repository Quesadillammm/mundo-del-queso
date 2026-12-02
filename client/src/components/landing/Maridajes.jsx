import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import WineBarRoundedIcon from "@mui/icons-material/WineBarRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../SectionHeading.jsx";

const pairings = [
  {
    cheese: "Manchego curado",
    wine: "Rioja Reserva",
    style: "Tinto · 14 meses en barrica",
    description:
      "La acidez del tempranillo limpia la grasa de la oveja mientras sus notas de vainilla abrazan el tostado del queso. Un abrazo castellano.",
  },
  {
    cheese: "Brie de Meaux",
    wine: "Chardonnay",
    style: "Blanco · fermentado en barrica",
    description:
      "La cremosidad del brie pide un blanco con cuerpo y acidez viva. La manteca y la fruta blanca del vino envuelven la corteza florida.",
  },
  {
    cheese: "Roquefort A.O.P.",
    wine: "Sauternes",
    style: "Dulce · botritizado",
    description:
      "El dulzor del vino equilibra la salinidad y el picante del azul. Un clásico imbatible: la intensidad encuentra su contrapunto.",
  },
  {
    cheese: "Cabrales",
    wine: "Sidra natural",
    style: "Burbuja · manzana ácida",
    description:
      "La efervescencia y la acidez de la sidra cortan la potencia del queso y limpian el paladar. Tradición asturiana en estado puro.",
  },
  {
    cheese: "Comté 18 meses",
    wine: "Vin jaune",
    style: "Blanco · crianza oxidativa",
    description:
      "Frutos secos con frutos secos: el Jura en estado puro. La nuez del vino se encuentra con la avellana del queso.",
  },
];

export default function Maridajes() {
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const current = pairings[selected];

  return (
    <Box id="maridajes" sx={{ py: { xs: 9, md: 13 }, bgcolor: "background.paper" }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <SectionHeading
              eyebrow="Maridajes"
              title="El vino correcto"
              accent="cambia todo"
              description="No buscamos reglas, buscamos complicidad. Elige un queso y descubre la bebida que mejor lo acompaña."
            />

            <Stack spacing={1.2} sx={{ mt: 4 }}>
              {pairings.map((pairing, index) => {
                const active = index === selected;
                return (
                  <Box
                    key={pairing.cheese}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelected(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelected(index);
                      }
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      p: 2,
                      borderRadius: 3,
                      cursor: "pointer",
                      border: "1px solid",
                      borderColor: active ? "primary.main" : "divider",
                      bgcolor: active ? "primary.main" : "transparent",
                      color: active ? "#FFF6E6" : "text.primary",
                      transition: "all .28s ease",
                      "&:hover": {
                        bgcolor: active ? "primary.dark" : "#F7EFE1",
                      },
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          bgcolor: active ? "rgba(255,246,230,0.12)" : "#F2E7D4",
                          color: active ? "secondary.light" : "primary.main",
                          flexShrink: 0,
                        }}
                      >
                        <WineBarRoundedIcon sx={{ fontSize: 20 }} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 800, fontSize: "0.95rem" }}>
                          {pairing.cheese}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: active ? "rgba(255,246,230,0.7)" : "text.secondary" }}
                        >
                          {pairing.style}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.4} alignItems="center" sx={{ flexShrink: 0 }}>
                      <Typography
                        sx={{
                          fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                          fontSize: "1.12rem",
                          fontWeight: 700,
                        }}
                      >
                        {pairing.wine}
                      </Typography>
                      <ArrowForwardRoundedIcon
                        sx={{ fontSize: 17, opacity: active ? 1 : 0.35 }}
                      />
                    </Stack>
                  </Box>
                );
              })}
            </Stack>

            <Button
              variant="outlined"
              size="large"
              sx={{ mt: 3.5 }}
              onClick={() => navigate("/registro")}
              endIcon={<ArrowForwardRoundedIcon />}
            >
              Ver todos los maridajes
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: "relative",
                height: { xs: 460, md: 620 },
                borderRadius: 6,
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src="/images/maridaje.jpg"
                alt="Vino y queso, maridaje perfecto"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(24,13,7,0.05) 0%, rgba(24,13,7,0.12) 45%, rgba(24,13,7,0.82) 100%)",
                }}
              />
              <Box
                key={selected}
                sx={{
                  position: "absolute",
                  left: 20,
                  right: 20,
                  bottom: 20,
                  p: { xs: 2.4, md: 3 },
                  borderRadius: 4,
                  bgcolor: "rgba(255,251,242,0.95)",
                  backdropFilter: "blur(12px)",
                  animation: "fadeUp .45s ease",
                  "@keyframes fadeUp": {
                    from: { opacity: 0, transform: "translateY(12px)" },
                    to: { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <WineBarRoundedIcon sx={{ color: "primary.main", fontSize: 18 }} />
                  <Typography
                    variant="overline"
                    sx={{ color: "primary.main", fontSize: "0.64rem" }}
                  >
                    {current.cheese} · {current.wine}
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: { xs: "1.25rem", md: "1.45rem" },
                    lineHeight: 1.45,
                    color: "text.primary",
                  }}
                >
                  “{current.description}”
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
