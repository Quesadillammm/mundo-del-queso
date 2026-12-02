import { Box, Typography } from "@mui/material";

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  light = false,
  maxWidth = 640,
}) {
  const centered = align === "center";
  return (
    <Box
      sx={{
        maxWidth,
        mx: centered ? "auto" : 0,
        textAlign: centered ? "center" : "left",
      }}
    >
      {eyebrow && (
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
            px: 1.8,
            py: 0.7,
            borderRadius: 999,
            border: "1px solid",
            borderColor: light ? "rgba(255,246,230,0.22)" : "divider",
            color: light ? "secondary.light" : "secondary.dark",
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: light ? "secondary.light" : "secondary.main",
            }}
          />
          <Typography variant="overline" sx={{ lineHeight: 1, fontSize: "0.66rem" }}>
            {eyebrow}
          </Typography>
        </Box>
      )}
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: "2.3rem", md: "3.2rem" },
          color: light ? "#FFF6E6" : "text.primary",
        }}
      >
        {title}{" "}
        {accent && (
          <Box
            component="span"
            sx={{
              fontStyle: "italic",
              color: light ? "secondary.light" : "primary.main",
            }}
          >
            {accent}
          </Box>
        )}
      </Typography>
      {description && (
        <Typography
          sx={{
            mt: 2,
            color: light ? "rgba(255,246,230,0.72)" : "text.secondary",
            fontSize: "1.02rem",
            maxWidth: 560,
            mx: centered ? "auto" : 0,
          }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
}
