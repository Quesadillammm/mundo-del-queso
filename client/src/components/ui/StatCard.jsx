import { Box, Card, CardContent, Typography } from "@mui/material";

export default function StatCard({ icon, label, value, caption, tone = "wine" }) {
  const tones = {
    wine: { bg: "#F2E2DE", fg: "#6E2A2A" },
    gold: { bg: "#F7EBCF", fg: "#8A6118" },
    olive: { bg: "#E6EDDD", fg: "#4E6B3C" },
    blue: { bg: "#E1EAF2", fg: "#2F5E7A" },
  };
  const palette = tones[tone] || tones.wine;

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent sx={{ p: 2.6 }}>
        <Box
          sx={{
            width: 46,
            height: 46,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: palette.bg,
            color: palette.fg,
            mb: 2,
          }}
        >
          {icon}
        </Box>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>
          {label}
        </Typography>
        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
            fontWeight: 700,
            fontSize: "2.1rem",
            lineHeight: 1.1,
            mt: 0.4,
          }}
        >
          {value}
        </Typography>
        {caption && (
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {caption}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
