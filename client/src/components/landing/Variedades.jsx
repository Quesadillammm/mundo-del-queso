import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router-dom";
import SectionHeading from "../SectionHeading.jsx";

const families = [
  {
    key: "fresco",
    number: "01",
    title: "Frescos",
    image: "/images/variedad-fresco.jpg",
    count: "18 variedades",
    description:
      "Leche, cuajo y el tiempo justo. Cremosos, luminosos y llenos de vida para la mesa de cada día.",
  },
  {
    key: "semimadurado",
    number: "02",
    title: "Semimadurados",
    image: "/images/variedad-semimadurado.jpg",
    count: "26 variedades",
    description:
      "Semanas de reposo que equilibran la ternura de la leche con los primeros rasgos de carácter.",
  },
  {
    key: "madurado",
    number: "03",
    title: "Madurados",
    image: "/images/variedad-madurado.jpg",
    count: "42 variedades",
    description:
      "Meses —o años— de cueva. Texturas cristalinas, aromas profundos y un sabor que cuenta su historia.",
  },
  {
    key: "azul",
    number: "04",
    title: "Azules",
    image: "/images/variedad-azul.jpg",
    count: "14 variedades",
    description:
      "Vetas azules, salinidad y audacia. Para quienes entienden el queso como una experiencia intensa.",
  },
];

export default function Variedades() {
  const navigate = useNavigate();

  return (
    <Box id="variedades" sx={{ py: { xs: 9, md: 13 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ md: "flex-end" }}
          justifyContent="space-between"
          gap={3}
          sx={{ mb: 6 }}
        >
          <SectionHeading
            eyebrow="Nuestras familias"
            title="Cuatro formas de"
            accent="entender el queso"
            description="Cada familia tiene su tempo, su textura y su momento. Descubre cómo las seleccionamos y con qué disfrutarlas."
          />
          <Button
            variant="outlined"
            onClick={() => navigate("/registro")}
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ flexShrink: 0 }}
          >
            Ver todo el catálogo
          </Button>
        </Stack>

        <Grid container spacing={2.5}>
          {families.map((family) => (
            <Grid key={family.key} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Box
                onClick={() => navigate("/registro")}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter") navigate("/registro");
                }}
                sx={{
                  position: "relative",
                  height: { xs: 430, md: 460 },
                  borderRadius: 5,
                  overflow: "hidden",
                  cursor: "pointer",
                  "&:hover .family-img": { transform: "scale(1.07)" },
                  "&:hover .family-arrow": {
                    transform: "translate(4px, -4px)",
                    bgcolor: "secondary.main",
                    color: "secondary.contrastText",
                  },
                }}
              >
                <Box
                  className="family-img"
                  component="img"
                  src={family.image}
                  alt={family.title}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 1s ease",
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(24,13,7,0.12) 0%, rgba(24,13,7,0.18) 45%, rgba(24,13,7,0.9) 100%)",
                  }}
                />
                <Typography
                  sx={{
                    position: "absolute",
                    top: 18,
                    left: 20,
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "rgba(255,246,230,0.65)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {family.number}
                </Typography>

                <Box sx={{ position: "absolute", left: 0, right: 0, bottom: 0, p: 2.6 }}>
                  <Typography
                    variant="h4"
                    sx={{ color: "#FFF6E6", fontSize: "2rem", mb: 0.4 }}
                  >
                    {family.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "secondary.light",
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontSize: "0.64rem",
                    }}
                  >
                    {family.count}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 1.2,
                      color: "rgba(255,246,230,0.78)",
                      fontSize: "0.86rem",
                      lineHeight: 1.65,
                    }}
                  >
                    {family.description}
                  </Typography>
                  <Box
                    className="family-arrow"
                    sx={{
                      mt: 2,
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      border: "1px solid rgba(255,246,230,0.4)",
                      color: "#FFF6E6",
                      display: "grid",
                      placeItems: "center",
                      transition: "all .3s ease",
                    }}
                  >
                    <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
