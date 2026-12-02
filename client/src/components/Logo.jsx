import { Box, Typography } from "@mui/material";

export default function Logo({ light = false, size = 40, compact = false }) {
  const ink = light ? "#FFF6E6" : "text.primary";
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.4 }}>
      <Box
        component="svg"
        viewBox="0 0 64 64"
        sx={{ width: size, height: size, flexShrink: 0 }}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="15" fill="#6E2A2A" />
        <path
          d="M13 41V25.5c0-2.2 1.5-3.8 3.7-4.3L45 14c2.7-.6 5 1.4 5 3.9V41z"
          fill="#E9C46A"
        />
        <circle cx="27" cy="29" r="3.4" fill="#6E2A2A" opacity="0.85" />
        <circle cx="39" cy="24" r="2.5" fill="#6E2A2A" opacity="0.85" />
        <circle cx="34" cy="35" r="2.2" fill="#6E2A2A" opacity="0.85" />
        <circle cx="22" cy="22" r="1.7" fill="#6E2A2A" opacity="0.6" />
        <path
          d="M13 41h37v6.5c0 2.2-1.8 4-4 4H17c-2.2 0-4-1.8-4-4z"
          fill="#C79A4B"
        />
        <path d="M13 41h37v2.4H13z" fill="#9E752F" opacity="0.55" />
      </Box>
      {!compact && (
        <Box sx={{ lineHeight: 1 }}>
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
              fontWeight: 700,
              fontSize: "1.42rem",
              letterSpacing: "-0.01em",
              color: ink,
            }}
          >
            El Mundo del Queso
          </Typography>
          <Typography
            sx={{
              fontSize: "0.62rem",
              letterSpacing: "0.28em",
              fontWeight: 700,
              color: light ? "rgba(255,246,230,0.62)" : "text.secondary",
              textTransform: "uppercase",
              mt: 0.5,
            }}
          >
            Quesería artesanal
          </Typography>
        </Box>
      )}
    </Box>
  );
}
