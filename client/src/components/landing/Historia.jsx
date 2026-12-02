import { Box, Container, Divider, Grid, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../SectionHeading.jsx";

export default function Historia() {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: { xs: 9, md: 13 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5.5 }}>
            <Box sx={{ position: "relative" }}>
              <Box
                component="img"
                src="/images/bodega.jpg"
                alt="Bodega de afinado de quesos"
                sx={{
                  width: "100%",
                  height: { xs: 430, md: 560 },
                  objectFit: "cover",
                  borderRadius: 6,
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: 20,
                  right: { xs: 16, md: -24 },
                  px: 2.4,
                  py: 1.8,
                  borderRadius: 3,
                  bgcolor: "secondary.main",
                  color: "secondary.contrastText",
                  boxShadow: "0 24px 40px -24px rgba(43,28,20,0.5)",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: "2.1rem",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  38
                </Typography>
                <Typography sx={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.08em" }}>
                  AÑOS DE OFICIO
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6.5 }}>
            <SectionHeading
              eyebrow="Nuestra bodega"
              title="El tiempo es el mejor"
              accent="ingrediente"
              description="En nuestra cueva de Guadarrama, la temperatura no sube de 12 °C y la humedad ronda el 90 %. Allí, cada rueda encuentra su ritmo. Nosotros solo escuchamos."
            />

            <Typography sx={{ mt: 3, color: "text.secondary" }}>
              Trabajamos con veintidós pequeñas queserías familiares de España,
              Francia, Italia y Países Bajos. Sin prisas, sin atajos: solo leche,
              cuajo, sal y tiempo. El resultado es un catálogo vivo que cambia con
              las estaciones.
            </Typography>

            <Box
              sx={{
                mt: 3.5,
                p: 3,
                borderRadius: 4,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                position: "relative",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                  fontSize: "1.5rem",
                  fontStyle: "italic",
                  lineHeight: 1.4,
                }}
              >
                “Un queso bueno no se explica: se comparte. Nuestro trabajo es que
                llegue a tu mesa en su mejor momento.”
              </Typography>
              <Stack direction="row" alignItems="center" spacing={1.4} sx={{ mt: 2 }}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "#FFF6E6",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 800,
                    fontSize: "0.85rem",
                  }}
                >
                  EQ
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: "0.9rem" }}>
                    Elena Quesera
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    Maestra quesera y fundadora
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <Stack
              direction="row"
              spacing={4}
              divider={<Divider orientation="vertical" flexItem />}
              sx={{ mt: 4 }}
            >
              {[
                { value: "22", label: "Queserías aliadas" },
                { value: "12 °C", label: "Temperatura de cueva" },
                { value: "38", label: "Denominaciones" },
              ].map((item) => (
                <Box key={item.label}>
                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                      fontSize: "1.7rem",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {item.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Box
              component="button"
              onClick={() => navigate("/registro")}
              sx={{
                mt: 4,
                background: "none",
                border: "none",
                p: 0,
                cursor: "pointer",
                fontWeight: 800,
                color: "primary.main",
                fontSize: "0.92rem",
                fontFamily: "inherit",
                borderBottom: "1px solid",
                borderColor: "primary.main",
                pb: 0.3,
              }}
            >
              Conoce nuestra historia
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
