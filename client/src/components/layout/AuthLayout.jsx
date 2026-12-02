import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import Logo from "../Logo.jsx";

export default function AuthLayout({ image, quote, author, children, caption }) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Grid container sx={{ minHeight: "100vh" }}>
        <Grid
          size={{ xs: 12, md: 5.5 }}
          sx={{
            display: { xs: "none", md: "block" },
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            component="img"
            src={image}
            alt="Quesería artesanal"
            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(24,13,7,0.72) 0%, rgba(24,13,7,0.25) 45%, rgba(24,13,7,0.9) 100%)",
            }}
          />
          <Stack
            sx={{
              position: "absolute",
              inset: 0,
              p: 5,
              color: "#FFF6E6",
              justifyContent: "space-between",
            }}
          >
            <Box component={RouterLink} to="/" sx={{ textDecoration: "none" }}>
              <Logo light size={44} />
            </Box>

            <Box sx={{ maxWidth: 420 }}>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                  fontSize: "2.1rem",
                  fontStyle: "italic",
                  lineHeight: 1.4,
                }}
              >
                “{quote}”
              </Typography>
              <Typography
                variant="overline"
                sx={{ color: "secondary.light", display: "block", mt: 2 }}
              >
                {author}
              </Typography>
            </Box>

            <Typography variant="caption" sx={{ color: "rgba(255,246,230,0.5)" }}>
              El Mundo del Queso · Quesería artesanal desde 1987
            </Typography>
          </Stack>
        </Grid>

        <Grid
          size={{ xs: 12, md: 6.5 }}
          sx={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            background:
              "radial-gradient(90% 60% at 100% 0%, rgba(199,154,75,0.12) 0%, transparent 60%)",
          }}
        >
          <Container maxWidth="sm" sx={{ py: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box component={RouterLink} to="/" sx={{ textDecoration: "none", display: { md: "none" } }}>
                <Logo size={38} />
              </Box>
              <Box
                component={RouterLink}
                to="/"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  color: "text.secondary",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  ml: { xs: "auto", md: 0 },
                  "&:hover": { color: "primary.main" },
                }}
              >
                <ArrowBackRoundedIcon sx={{ fontSize: 18 }} />
                Volver al inicio
              </Box>
            </Stack>
          </Container>

          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              py: 4,
            }}
          >
            <Container maxWidth="sm">
              <Box sx={{ maxWidth: 460, mx: "auto" }}>
                {children}
                {caption && (
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", display: "block", textAlign: "center", mt: 3 }}
                  >
                    {caption}
                  </Typography>
                )}
              </Box>
            </Container>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
