import { Box, Typography } from "@mui/material";

export default function PageHeader({ eyebrow, title, subtitle, action }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        mb: 3.5,
      }}
    >
      <Box>
        {eyebrow && (
          <Typography
            variant="overline"
            sx={{ color: "secondary.dark", display: "block", mb: 0.8 }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h3"
          sx={{ fontSize: { xs: "2.1rem", md: "2.6rem" }, lineHeight: 1.05 }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ color: "text.secondary", mt: 1, maxWidth: 620 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  );
}
