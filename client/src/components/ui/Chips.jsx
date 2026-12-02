import { Box, Chip } from "@mui/material";
import { categoryStyles, statusStyles, milkStyles } from "../../theme.js";

export function CategoryChip({ category, size = "small", ...rest }) {
  const style = categoryStyles[category] || categoryStyles.fresco;
  return (
    <Chip
      label={style.label}
      size={size}
      sx={{
        bgcolor: style.background,
        color: style.color,
        fontWeight: 800,
        fontSize: "0.7rem",
        letterSpacing: "0.02em",
        ...rest.sx,
      }}
      {...rest}
    />
  );
}

export function StatusChip({ status, size = "small" }) {
  const style = statusStyles[status] || statusStyles.pendiente;
  return (
    <Chip
      label={style.label}
      size={size}
      sx={{
        bgcolor: style.background,
        color: style.color,
        fontWeight: 800,
        fontSize: "0.72rem",
      }}
    />
  );
}

export function MilkChip({ milk, size = "small" }) {
  return (
    <Chip
      label={`Leche de ${milkStyles[milk]?.toLowerCase() || "vaca"}`}
      size={size}
      variant="outlined"
      sx={{
        fontSize: "0.7rem",
        fontWeight: 700,
        color: "text.secondary",
        borderColor: "divider",
      }}
    />
  );
}

export function IntensityDots({ value = 3, light = false }) {
  return (
    <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Box
          key={index}
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor:
              index < value
                ? light
                  ? "secondary.light"
                  : "secondary.main"
                : light
                  ? "rgba(255,246,230,0.22)"
                  : "rgba(43,28,20,0.14)",
          }}
        />
      ))}
    </Box>
  );
}
