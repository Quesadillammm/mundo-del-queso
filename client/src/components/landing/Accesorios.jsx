import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import ContentCutRoundedIcon from "@mui/icons-material/ContentCutRounded";
import CarpenterRoundedIcon from "@mui/icons-material/CarpenterRounded";
import RedeemRoundedIcon from "@mui/icons-material/RedeemRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../SectionHeading.jsx";

const items = [
  {
    icon: <ContentCutRoundedIcon />,
    title: "Cuchillos de quesero",
    text: "Hojas finas y mangos de olivo para cortes limpios, sin romper la pasta.",
  },
  {
    icon: <CarpenterRoundedIcon />,
    title: "Tablas de madera",
    text: "Roble y olivo curados a mano. La base perfecta para tu selección.",
  },
  {
    icon: <RedeemRoundedIcon />,
    title: "Kits de degustación",
    text: "Todo lo necesario para estrenarte: quesos, accesorios y guía de maridaje.",
  },
];

export default function Accesorios() {
  const navigate = useNavigate();

  return (
    <Box id="accesorios" sx={{ bgcolor: "#2A1911", py: { xs: 9, md: 13 }, color: "#FFF6E6" }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5.5 }}>
            <Box sx={{ position: "relative" }}>
              <Box
                component="img"
                src="/images/accesorios.jpg"
                alt="Cuchillos y tabla de quesos artesanal"
                sx={{
                  width: "100%",
                  height: { xs: 400, md: 600 },
                  objectFit: "cover",
                  borderRadius: 6,
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 6,
                  background:
                    "linear-gradient(180deg, rgba(42,25,17,0.05) 0%, rgba(42,25,17,0.35) 100%)",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: 20,
                  bottom: 20,
                  right: { xs: 20, sm: "auto" },
                  px: 2.4,
                  py: 1.8,
                  borderRadius: 3,
                  bgcolor: "rgba(255,251,242,0.94)",
                  color: "text.primary",
                  maxWidth: 250,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    lineHeight: 1.2,
                  }}
                >
                  Hechos para durar
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Materiales nobles, oficio de siempre.
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6.5 }}>
            <SectionHeading
              eyebrow="El equipaje del quesero"
              title="Accesorios con"
              accent="alma"
              description="El queso merece las herramientas adecuadas. Piezas seleccionadas por artesanos locales para cortar, servir y conservar."
              light
            />

            <Stack spacing={0} sx={{ mt: 4 }}>
              {items.map((item, index) => (
                <Box key={item.title}>
                  <Stack direction="row" spacing={2.4} sx={{ py: 2.6 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 3,
                        flexShrink: 0,
                        display: "grid",
                        placeItems: "center",
                        border: "1px solid",
                        borderColor: "rgba(255,246,230,0.18)",
                        color: "secondary.light",
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: "1rem", mb: 0.3 }}>
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "rgba(255,246,230,0.66)", maxWidth: 460 }}
                      >
                        {item.text}
                      </Typography>
                    </Box>
                  </Stack>
                  {index < items.length - 1 && (
                    <Box sx={{ height: 1, bgcolor: "rgba(255,246,230,0.12)" }} />
                  )}
                </Box>
              ))}
            </Stack>

            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/registro")}
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                mt: 3.5,
                color: "#FFF6E6",
                borderColor: "rgba(255,246,230,0.35)",
                "&:hover": { borderColor: "secondary.light", color: "secondary.light" },
              }}
            >
              Descubrir accesorios
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
