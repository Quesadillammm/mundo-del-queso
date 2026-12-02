import { Box, Container, Stack, Typography } from "@mui/material";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import SavingsRoundedIcon from "@mui/icons-material/SavingsRounded";
import Navbar from "../components/landing/Navbar.jsx";
import Hero from "../components/landing/Hero.jsx";
import Marquee from "../components/landing/Marquee.jsx";
import Variedades from "../components/landing/Variedades.jsx";
import TablaRitual from "../components/landing/TablaRitual.jsx";
import SeleccionCasa from "../components/landing/SeleccionCasa.jsx";
import Accesorios from "../components/landing/Accesorios.jsx";
import Maridajes from "../components/landing/Maridajes.jsx";
import Historia from "../components/landing/Historia.jsx";
import CtaFinal from "../components/landing/CtaFinal.jsx";
import Footer from "../components/landing/Footer.jsx";

const benefits = [
  {
    icon: <LocalShippingRoundedIcon />,
    title: "Envío isotérmico 24/48 h",
    text: "Tu selección llega en frío, protegida y lista para disfrutar.",
  },
  {
    icon: <VerifiedRoundedIcon />,
    title: "Selección de maestros",
    text: "Cada queso pasa por la cata de nuestro equipo antes de entrar.",
  },
  {
    icon: <SavingsRoundedIcon />,
    title: "Envío gratis desde $250.000",
    text: "Porque una buena tabla siempre merece algún acompañante más.",
  },
];

export default function Landing() {
  return (
    <Box sx={{ bgcolor: "background.default" }}>
      <Navbar />
      <Hero />
      <Marquee />

      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          divider={
            <Box
              sx={{
                width: { xs: "100%", md: 1 },
                height: { xs: 1, md: "auto" },
                bgcolor: "divider",
              }}
            />
          }
          spacing={{ xs: 2.5, md: 0 }}
          sx={{ py: { xs: 4, md: 5 }, justifyContent: "space-between" }}
        >
          {benefits.map((benefit) => (
            <Stack
              key={benefit.title}
              direction="row"
              spacing={1.6}
              alignItems="flex-start"
              sx={{ flex: 1, px: { md: 3 } }}
            >
              <Box sx={{ color: "primary.main", mt: 0.2 }}>{benefit.icon}</Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: "0.88rem" }}>
                  {benefit.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                  {benefit.text}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Container>

      <Variedades />
      <TablaRitual />
      <SeleccionCasa />
      <Accesorios />
      <Maridajes />
      <Historia />
      <CtaFinal />
      <Footer />
    </Box>
  );
}
