import { Box, Container, Typography } from "@mui/material";

const words = [
  "Frescos",
  "Madurados",
  "Azules",
  "De oveja",
  "De cabra",
  "Artesanos",
  "De cueva",
  "Con carácter",
];

export default function Marquee() {
  const content = [...words, ...words, ...words];
  return (
    <Box
      sx={{
        bgcolor: "secondary.main",
        color: "secondary.contrastText",
        overflow: "hidden",
        py: 1.5,
        borderTop: "1px solid rgba(43,28,20,0.12)",
        borderBottom: "1px solid rgba(43,28,20,0.12)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          width: "max-content",
          animation: "marquee 38s linear infinite",
          "@keyframes marquee": {
            from: { transform: "translateX(0)" },
            to: { transform: "translateX(-33.333%)" },
          },
          "&:hover": { animationPlayState: "paused" },
        }}
      >
        {content.map((word, index) => (
          <Box key={`${word}-${index}`} sx={{ display: "flex", alignItems: "center" }}>
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                fontSize: { xs: "1.05rem", md: "1.25rem" },
                fontWeight: 600,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
                px: 3,
              }}
            >
              {word}
            </Typography>
            <Typography sx={{ opacity: 0.5, fontSize: "0.8rem" }}>✦</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
