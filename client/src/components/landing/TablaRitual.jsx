import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../SectionHeading.jsx";

const steps = [
  {
    number: "01",
    title: "Elige de tres a cinco quesos",
    text: "Combina una familia fresca, una curada y un azul. La diversidad es la que hace cantar a la tabla.",
  },
  {
    number: "02",
    title: "Equilibra texturas y fuerzas",
    text: "Algo cremoso, algo firme y algo intenso. Alterna intensidades para que cada bocado sea un descubrimiento.",
  },
  {
    number: "03",
    title: "Suma acompañamientos",
    text: "Pan de masa madre, fruta de temporada, miel, membrillo y frutos secos. Pocos, buenos y bien colocados.",
  },
  {
    number: "04",
    title: "Cuida el maridaje",
    text: "Una copa de vino, sidra natural o cerveza artesanal. La bebida debe acompañar, nunca tapar.",
  },
];

export default function TablaRitual() {
  const navigate = useNavigate();

  return (
    <Box id="tablas" sx={{ py: { xs: 9, md: 13 }, bgcolor: "background.paper" }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: "relative", pr: { xs: 0, md: 4 }, pb: { xs: 8, md: 6 } }}>
              <Box
                component="img"
                src="/images/tabla.jpg"
                alt="Tabla de quesos artesanal"
                sx={{
                  width: "100%",
                  height: { xs: 380, md: 560 },
                  objectFit: "cover",
                  borderRadius: 6,
                  boxShadow: "0 40px 80px -50px rgba(43,28,20,0.65)",
                }}
              />
              <Box
                component="img"
                src="/images/bodega-detalle.jpg"
                alt="Bodega de afinado"
                sx={{
                  display: { xs: "none", sm: "block" },
                  position: "absolute",
                  right: { sm: -8, md: 0 },
                  bottom: 0,
                  width: { sm: 190, md: 230 },
                  height: { sm: 210, md: 245 },
                  objectFit: "cover",
                  borderRadius: 4,
                  border: "6px solid",
                  borderColor: "background.paper",
                  boxShadow: "0 30px 50px -30px rgba(43,28,20,0.55)",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 16, md: -26 },
                  top: { xs: 16, md: 40 },
                  px: 2.2,
                  py: 1.6,
                  borderRadius: 3,
                  bgcolor: "rgba(255,253,247,0.95)",
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 20px 40px -25px rgba(43,28,20,0.4)",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: "1.9rem",
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "primary.main",
                  }}
                >
                  5
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.66rem", letterSpacing: "0.06em" }}
                >
                  quesos · 1 tabla
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <SectionHeading
              eyebrow="El ritual"
              title="La tabla perfecta"
              accent="existe"
              description="No hay reglas eternas, pero sí pequeños gestos que transforman un plato en una experiencia. Estos son los nuestros."
            />

            <Stack spacing={2.6} sx={{ mt: 4 }}>
              {steps.map((step) => (
                <Stack key={step.number} direction="row" spacing={2.2}>
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: "50%",
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "#FBF4E8",
                      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "primary.main",
                    }}
                  >
                    {step.number}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 800, mb: 0.3 }}>{step.title}</Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {step.text}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>

            <Button
              variant="contained"
              size="large"
              sx={{ mt: 4.5 }}
              onClick={() => navigate("/registro")}
              endIcon={<ArrowForwardRoundedIcon />}
            >
              Diseña tu propia tabla
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
