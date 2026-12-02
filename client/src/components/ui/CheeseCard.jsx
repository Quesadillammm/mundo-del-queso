import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { CategoryChip, IntensityDots } from "./Chips.jsx";
import { cop } from "../../utils/format.js";

export default function CheeseCard({
  cheese,
  onAdd,
  onOpen,
  addLabel = "Añadir",
  dense = false,
}) {
  const [image, setImage] = useState(cheese.image || "/images/tabla.jpg");

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "transform .35s ease, box-shadow .35s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 34px 60px -34px rgba(43,28,20,0.45)",
        },
        "&:hover .cheese-img": { transform: "scale(1.06)" },
      }}
    >
      <Box sx={{ position: "relative", overflow: "hidden", bgcolor: "#EFE5D2" }}>
        <Box
          component="img"
          className="cheese-img"
          src={image}
          alt={cheese.name}
          onError={() => setImage("/images/tabla.jpg")}
          sx={{
            width: "100%",
            height: dense ? 170 : 215,
            objectFit: "cover",
            display: "block",
            transition: "transform .7s ease",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(25,15,9,0.28) 0%, rgba(25,15,9,0) 38%, rgba(25,15,9,0.25) 100%)",
          }}
        />
        <Box sx={{ position: "absolute", top: 12, left: 12 }}>
          <CategoryChip category={cheese.category} />
        </Box>
        {cheese.stock === 0 && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(30,18,11,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              sx={{
                color: "#FFF6E6",
                fontWeight: 800,
                letterSpacing: "0.12em",
                fontSize: "0.75rem",
                textTransform: "uppercase",
              }}
            >
              Sin stock
            </Typography>
          </Box>
        )}
        <Box
          sx={{
            position: "absolute",
            bottom: 12,
            right: 12,
            px: 1,
            py: 0.5,
            borderRadius: 999,
            bgcolor: "rgba(25,15,9,0.55)",
            backdropFilter: "blur(6px)",
          }}
        >
          <IntensityDots value={cheese.intensity} light />
        </Box>
      </Box>

      <CardContent
        sx={{
          p: 2.4,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          gap: 0.8,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
            fontSize: "1.35rem",
            lineHeight: 1.15,
          }}
        >
          {cheese.name}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", letterSpacing: "0.05em" }}
        >
          {cheese.origin}
        </Typography>
        {!dense && (
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              fontSize: "0.83rem",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: 42,
            }}
          >
            {cheese.description}
          </Typography>
        )}

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mt: "auto", pt: 1.4 }}
        >
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: "1.08rem" }}>
              {cop(cheese.price)}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {cheese.weight}
            </Typography>
          </Box>

          {onAdd ? (
            <Tooltip title={cheese.stock === 0 ? "Sin stock" : addLabel}>
              <span>
                <Button
                  size="small"
                  variant="contained"
                  disabled={cheese.stock === 0}
                  onClick={() => onAdd(cheese)}
                  startIcon={<AddShoppingCartRoundedIcon />}
                  sx={{ px: 2 }}
                >
                  {addLabel}
                </Button>
              </span>
            </Tooltip>
          ) : (
            <IconButton
              onClick={() => onOpen?.(cheese)}
              aria-label={`Ver ${cheese.name}`}
              sx={{
                bgcolor: "primary.main",
                color: "primary.contrastText",
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              <ArrowForwardRoundedIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
