import { Box, Button, Typography } from "@mui/material";

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  sx,
}) {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: 7,
        px: 3,
        borderRadius: 4,
        border: "1px dashed",
        borderColor: "divider",
        bgcolor: "rgba(255,253,247,0.6)",
        ...sx,
      }}
    >
      {icon && (
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            bgcolor: "#F2E7D4",
            color: "primary.main",
            mx: "auto",
            mb: 2,
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="h5" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", maxWidth: 380, mx: "auto" }}
      >
        {description}
      </Typography>
      {actionLabel && (
        <Button onClick={onAction} variant="contained" sx={{ mt: 3 }}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}
