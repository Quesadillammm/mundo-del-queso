import { Box, Button, Container, Divider, Stack, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "94vh", md: "100vh" },
        display: "flex",
        alignItems: "center",
        color: "#FFF6E6",
        overflow: "hidden",
        backgroundImage: "url(/images/hero.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(100deg, rgba(24,13,7,0.94) 0%, rgba(24,13,7,0.78) 38%, rgba(24,13,7,0.32) 72%, rgba(24,13,7,0.5) 100%)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 80% at 80% 20%, rgba(199,154,75,0.14) 0%, transparent 55%)",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 16, md: 10 } }}>
        <Box sx={{ maxWidth: 680 }}>
          <Stack direction="row" alignItems="center" spacing={1.4} sx={{ mb: 3 }}>
            <Box sx={{ width: 44, height: 1, bgcolor: "secondary.main" }} />
            <Typography
              variant="overline"
              sx={{ color: "secondary.light", letterSpacing: "0.28em" }}
            >
              Quesería artesanal · Desde 1987
            </Typography>
          </Stack>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "3.3rem", sm: "4.3rem", md: "5.4rem" },
              color: "#FFF8EC",
              textWrap: "balance",
            }}
          >
            El arte de saborear
            <Box component="span" sx={{ display: "block", fontStyle: "italic", color: "#E3C27E" }}>
              el queso.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 3,
              maxWidth: 520,
              color: "rgba(255,246,230,0.8)",
              fontSize: { xs: "1rem", md: "1.08rem" },
              lineHeight: 1.8,
            }}
          >
            Una selección cuidadosa de quesos frescos, madurados en cueva y azules
            con carácter. Tablas de degustación, accesorios y maridajes pensados
            para convertir cada encuentro en un ritual.
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.6}
            sx={{ mt: 4.5 }}
          >
            <Button
              size="large"
              variant="contained"
              color="secondary"
              onClick={() => navigate("/registro")}
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ color: "secondary.contrastText", px: 3.4 }}
            >
              Explorar el catálogo
            </Button>
            <Button
              size="large"
              variant="outlined"
              startIcon={<PlayCircleOutlineRoundedIcon />}
              href="#tablas"
              sx={{
                color: "#FFF6E6",
                borderColor: "rgba(255,246,230,0.4)",
                "&:hover": { borderColor: "#FFF6E6", bgcolor: "rgba(255,246,230,0.06)" },
              }}
            >
              Descubrir las tablas
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={{ xs: 3, sm: 5 }}
            sx={{ mt: { xs: 6, md: 8 } }}
          >
            {[
              { value: "120+", label: "Quesos de autor" },
              { value: "38", label: "Denominaciones" },
              { value: "4,9/5", label: "2.400 valoraciones" },
            ].map((stat, index) => (
              <Box key={stat.label} sx={{ position: "relative", pl: index === 0 ? 0 : 2.5 }}>
                {index > 0 && (
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{
                      position: "absolute",
                      left: 0,
                      borderColor: "rgba(255,246,230,0.2)",
                    }}
                  />
                )}
                <Typography
                  sx={{
                    fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                    fontSize: { xs: "1.8rem", md: "2.2rem" },
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "rgba(255,246,230,0.62)", letterSpacing: "0.06em" }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>

      <Box
        sx={{
          display: { xs: "none", lg: "block" },
          position: "absolute",
          right: { lg: 48, xl: 90 },
          bottom: 64,
          width: 268,
          p: 2,
          borderRadius: 4,
          bgcolor: "rgba(255,251,242,0.94)",
          color: "text.primary",
          backdropFilter: "blur(14px)",
          boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)",
          transform: "rotate(-2deg)",
        }}
      >
        <Box
          component="img"
          src="/images/tabla.jpg"
          alt="Tabla de quesos de la casa"
          sx={{ width: "100%", height: 132, objectFit: "cover", borderRadius: 3 }}
        />
        <Stack direction="row" alignItems="center" spacing={0.4} sx={{ mt: 1.6 }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <StarRoundedIcon key={star} sx={{ fontSize: 15, color: "secondary.main" }} />
          ))}
          <Typography variant="caption" sx={{ color: "text.secondary", ml: 0.6 }}>
            Favorita de la casa
          </Typography>
        </Stack>
        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
            fontSize: "1.3rem",
            fontWeight: 700,
            mt: 0.6,
            lineHeight: 1.2,
          }}
        >
          La tabla del mes
        </Typography>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 0.8 }}>
          <Typography sx={{ color: "text.secondary", fontSize: "0.82rem" }}>
            5 quesos + maridaje
          </Typography>
          <Typography sx={{ fontWeight: 800 }}>$189.000</Typography>
        </Stack>
      </Box>
    </Box>
  );
}
