import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ShoppingBasketRoundedIcon from "@mui/icons-material/ShoppingBasketRounded";
import { useCart } from "../../context/CartContext.jsx";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import CheckoutDialog from "./CheckoutDialog.jsx";
import EmptyState from "./EmptyState.jsx";
import { cop, FREE_SHIPPING_FROM, SHIPPING_COST } from "../../utils/format.js";

export default function CartDrawer() {
  const cart = useCart();
  const { notify } = useFeedback();
  const navigate = useNavigate();
  const [checkout, setCheckout] = useState(false);

  const shipping = cart.subtotal >= FREE_SHIPPING_FROM || cart.subtotal === 0
    ? 0
    : SHIPPING_COST;
  const total = Math.round((cart.subtotal + shipping) * 100) / 100;
  const missing = Math.max(0, FREE_SHIPPING_FROM - cart.subtotal);

  return (
    <>
      <Drawer
        anchor="right"
        open={cart.open}
        onClose={cart.closeCart}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "100%", sm: 430 },
              bgcolor: "background.paper",
              display: "flex",
              flexDirection: "column",
            },
          },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}
        >
          <Box>
            <Typography variant="h6">Tu cesta</Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {cart.count} {cart.count === 1 ? "producto" : "productos"}
            </Typography>
          </Box>
          <IconButton onClick={cart.closeCart} aria-label="Cerrar cesta">
            <CloseRoundedIcon />
          </IconButton>
        </Stack>

        {cart.items.length === 0 ? (
          <Box sx={{ p: 2.5, flexGrow: 1, display: "grid", placeItems: "center" }}>
            <EmptyState
              icon={<ShoppingBasketRoundedIcon />}
              title="Tu cesta está vacía"
              description="Explora el catálogo y añade tus quesos favoritos para crear una selección única."
              actionLabel="Ir al catálogo"
              onAction={() => {
                cart.closeCart();
                navigate("/panel/catalogo");
              }}
            />
          </Box>
        ) : (
          <>
            <Box sx={{ flexGrow: 1, overflowY: "auto", px: 2.5, py: 2 }}>
              <Stack spacing={1.5}>
                {cart.items.map((item) => (
                  <Box
                    key={item._id}
                    sx={{
                      display: "flex",
                      gap: 1.5,
                      p: 1.2,
                      borderRadius: 3,
                      bgcolor: "#FBF5EA",
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.name}
                      sx={{
                        width: 74,
                        height: 74,
                        borderRadius: 2,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Stack direction="row" justifyContent="space-between" gap={1}>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.9rem",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.name}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => cart.remove(item._id)}
                          aria-label={`Quitar ${item.name}`}
                          sx={{ color: "text.secondary" }}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {item.weight} · {cop(item.price)}
                      </Typography>
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{ mt: 0.8 }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 999,
                            px: 0.5,
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() => cart.setQty(item._id, item.qty - 1)}
                            aria-label="Reducir cantidad"
                          >
                            <RemoveRoundedIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                          <Typography sx={{ minWidth: 22, textAlign: "center", fontWeight: 700 }}>
                            {item.qty}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => cart.setQty(item._id, item.qty + 1)}
                            disabled={item.qty >= (item.stock ?? 99)}
                            aria-label="Aumentar cantidad"
                          >
                            <AddRoundedIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Stack>
                        <Typography sx={{ fontWeight: 800, fontSize: "0.92rem" }}>
                          {cop(item.price * item.qty)}
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>

            <Box
              sx={{
                px: 3,
                py: 2.5,
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "#FFFDF8",
              }}
            >
              {missing > 0 ? (
                <Box sx={{ mb: 1.5 }}>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    Te faltan {cop(missing)} para el envío gratuito
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(100, (cart.subtotal / FREE_SHIPPING_FROM) * 100)}
                    sx={{ mt: 0.6, height: 6, borderRadius: 999, bgcolor: "#EEE3D0" }}
                  />
                </Box>
              ) : (
                <Typography
                  variant="caption"
                  sx={{ color: "success.main", fontWeight: 700, display: "block", mb: 1.2 }}
                >
                  ¡Enhorabuena! Tu pedido tiene envío gratuito.
                </Typography>
              )}

              <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.4 }}>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Subtotal
                </Typography>
                <Typography variant="body2">{cop(cart.subtotal)}</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Envío
                </Typography>
                <Typography variant="body2">
                  {shipping === 0 ? "Gratis" : cop(shipping)}
                </Typography>
              </Stack>
              <Divider sx={{ mb: 1.4 }} />
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography sx={{ fontWeight: 800, fontSize: "1.05rem" }}>Total</Typography>
                <Typography sx={{ fontWeight: 800, fontSize: "1.05rem" }}>
                  {cop(total)}
                </Typography>
              </Stack>
              <Button
                fullWidth
                size="large"
                variant="contained"
                onClick={() => setCheckout(true)}
              >
                Tramitar pedido
              </Button>
              <Button fullWidth sx={{ mt: 1 }} color="inherit" onClick={cart.closeCart}>
                Seguir comprando
              </Button>
            </Box>
          </>
        )}
      </Drawer>

      <CheckoutDialog
        open={checkout}
        onClose={() => setCheckout(false)}
        payload={{
          items: cart.items.map((item) => ({ cheeseId: item._id, qty: item.qty })),
        }}
        lines={cart.items.map((item) => ({
          name: item.name,
          qty: item.qty,
          price: item.price * item.qty,
        }))}
        subtotal={cart.subtotal}
        shipping={shipping}
        total={total}
        onSuccess={() => {
          cart.clear();
          cart.closeCart();
          notify("Pedido confirmado. Ya estamos preparando tu selección.", "success");
          navigate("/panel/pedidos");
        }}
      />
    </>
  );
}
