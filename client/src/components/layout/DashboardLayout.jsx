import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import WineBarRoundedIcon from "@mui/icons-material/WineBarRounded";
import Logo from "../Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import CartDrawer from "../ui/CartDrawer.jsx";
import { initials } from "../../utils/format.js";

const navByRole = {
  admin: [
    { label: "Resumen", to: "/admin", icon: <DashboardRoundedIcon /> },
    { label: "Catálogo", to: "/admin/catalogo", icon: <Inventory2RoundedIcon /> },
    { label: "Pedidos", to: "/admin/pedidos", icon: <ReceiptLongRoundedIcon /> },
    { label: "Usuarios", to: "/admin/usuarios", icon: <PeopleAltRoundedIcon /> },
  ],
  user: [
    { label: "Inicio", to: "/panel", icon: <GridViewRoundedIcon /> },
    { label: "Catálogo", to: "/panel/catalogo", icon: <StorefrontRoundedIcon /> },
    { label: "Mis tablas", to: "/panel/tablas", icon: <WineBarRoundedIcon /> },
    { label: "Mis pedidos", to: "/panel/pedidos", icon: <ReceiptLongRoundedIcon /> },
    { label: "Mi perfil", to: "/panel/perfil", icon: <PersonRoundedIcon /> },
  ],
};

const titleByPath = {
  "/admin": "Resumen general",
  "/admin/catalogo": "Catálogo de quesos",
  "/admin/pedidos": "Pedidos",
  "/admin/usuarios": "Usuarios",
  "/panel": "Inicio",
  "/panel/catalogo": "Catálogo",
  "/panel/tablas": "Mis tablas",
  "/panel/pedidos": "Mis pedidos",
  "/panel/perfil": "Mi perfil",
};

const SIDEBAR_WIDTH = 276;

function SidebarContent({ role, onNavigate }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const items = navByRole[role];

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#2A1911",
        color: "rgba(255,246,230,0.72)",
        px: 2,
        py: 2.5,
      }}
    >
      <Box sx={{ px: 1, mb: 3.5 }}>
        <Box component={RouterLink} to="/" sx={{ textDecoration: "none" }}>
          <Logo light size={42} />
        </Box>
      </Box>

      <Typography
        variant="overline"
        sx={{ color: "rgba(255,246,230,0.38)", px: 1.5, fontSize: "0.6rem", mb: 1 }}
      >
        {role === "admin" ? "Administración" : "Mi cuenta"}
      </Typography>

      <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        {items.map((item) => {
          const active = location.pathname === item.to;
          return (
            <ListItemButton
              key={item.to}
              onClick={() => {
                navigate(item.to);
                onNavigate?.();
              }}
              sx={{
                color: active ? "#FFF6E6" : "inherit",
                bgcolor: active ? "rgba(199,154,75,0.16)" : "transparent",
                borderLeft: "3px solid",
                borderColor: active ? "secondary.main" : "transparent",
                px: 1.5,
                py: 1.1,
                "&:hover": { bgcolor: "rgba(255,246,230,0.07)", color: "#FFF6E6" },
              }}
            >
              <ListItemIcon sx={{ minWidth: 38, color: active ? "secondary.light" : "inherit" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: active ? 800 : 600 }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ my: 2.5, borderColor: "rgba(255,246,230,0.1)" }} />

      <Box
        sx={{
          px: 1.5,
          py: 1.2,
          borderRadius: 3,
          bgcolor: "rgba(255,246,230,0.05)",
          border: "1px solid rgba(255,246,230,0.07)",
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.6 }}>
          <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "secondary.main" }} />
          <Typography sx={{ fontSize: "0.68rem", letterSpacing: "0.14em", fontWeight: 800 }}>
            {role === "admin" ? "PANEL ADMIN" : "CLUB DEL QUESO"}
          </Typography>
        </Stack>
        <Typography sx={{ fontSize: "0.74rem", color: "rgba(255,246,230,0.5)", lineHeight: 1.6 }}>
          {role === "admin"
            ? "Gestiona catálogo, pedidos y usuarios de la plataforma."
            : "Diseña tablas, pide tus quesos favoritos y descubre nuevos maridajes."}
        </Typography>
      </Box>

      <Box sx={{ mt: "auto" }}>
        <Box
          sx={{
            p: 1.4,
            borderRadius: 3,
            bgcolor: "rgba(255,246,230,0.06)",
            display: "flex",
            alignItems: "center",
            gap: 1.2,
          }}
        >
          <Avatar
            sx={{
              width: 38,
              height: 38,
              bgcolor: "secondary.main",
              color: "secondary.contrastText",
              fontSize: "0.8rem",
              fontWeight: 800,
            }}
          >
            {initials(user?.name)}
          </Avatar>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography
              sx={{
                color: "#FFF6E6",
                fontWeight: 700,
                fontSize: "0.84rem",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.name}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.7rem",
                color: "rgba(255,246,230,0.45)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.email}
            </Typography>
          </Box>
          <Tooltip title="Cerrar sesión">
            <IconButton
              size="small"
              onClick={() => {
                navigate("/");
                logout();
              }}
              sx={{ color: "rgba(255,246,230,0.6)" }}
            >
              <LogoutRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}

export default function DashboardLayout({ role = "user" }) {
  const { user, logout } = useAuth();
  const { count, openCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const isAdmin = role === "admin";
  const title = titleByPath[location.pathname] || "Mi panel";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F6F0E4" }}>
      <Box
        component="nav"
        sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }}
        aria-label="Navegación principal"
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { width: SIDEBAR_WIDTH, border: "none" },
          }}
        >
          <SidebarContent role={role} onNavigate={() => setMobileOpen(false)} />
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: SIDEBAR_WIDTH,
              border: "none",
              boxSizing: "border-box",
            },
          }}
        >
          <SidebarContent role={role} />
        </Drawer>
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: "rgba(246,240,228,0.88)",
            backdropFilter: "blur(14px)",
            color: "text.primary",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Toolbar sx={{ minHeight: { xs: 68, md: 78 }, gap: 1, px: { xs: 2, md: 4 } }}>
            <IconButton
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: "none" }, mr: 0.5 }}
              aria-label="Abrir menú"
            >
              <MenuRoundedIcon />
            </IconButton>

            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", display: { xs: "none", sm: "block" } }}
              >
                {isAdmin ? "Administración" : "Área de cliente"} · El Mundo del Queso
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
                  fontSize: { xs: "1.45rem", md: "1.65rem" },
                  fontWeight: 700,
                  lineHeight: 1.15,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {title}
              </Typography>
            </Box>

            <Tooltip title="Ver la web">
              <IconButton component={RouterLink} to="/" sx={{ color: "text.secondary" }}>
                <StorefrontRoundedIcon />
              </IconButton>
            </Tooltip>

            {!isAdmin && (
              <Tooltip title="Abrir cesta">
                <IconButton onClick={openCart} sx={{ color: "text.secondary" }}>
                  <Badge
                    badgeContent={count}
                    color="primary"
                    sx={{ "& .MuiBadge-badge": { fontWeight: 800 } }}
                  >
                    <ShoppingBagRoundedIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
            )}

            <Divider orientation="vertical" flexItem sx={{ mx: 0.8, my: 1.6 }} />

            <Tooltip title="Abrir menú de cuenta">
              <IconButton onClick={(event) => setAnchorEl(event.currentTarget)} sx={{ p: 0.4 }}>
                <Avatar
                  sx={{
                    width: 38,
                    height: 38,
                    bgcolor: "primary.main",
                    fontSize: "0.8rem",
                    fontWeight: 800,
                  }}
                >
                  {initials(user?.name)}
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              slotProps={{
                paper: { sx: { mt: 1.2, minWidth: 230, p: 1 } },
              }}
            >
              <Box sx={{ px: 1.5, py: 1 }}>
                <Typography sx={{ fontWeight: 800, fontSize: "0.9rem" }}>{user?.name}</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {user?.email}
                </Typography>
              </Box>
              <Divider sx={{ my: 0.8 }} />
              {!isAdmin && (
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null);
                    navigate("/panel/perfil");
                  }}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemIcon>
                    <PersonRoundedIcon fontSize="small" />
                  </ListItemIcon>
                  Mi perfil
                </MenuItem>
              )}
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  navigate("/");
                  logout();
                }}
                sx={{ borderRadius: 2, color: "error.main" }}
              >
                <ListItemIcon>
                  <LogoutRoundedIcon fontSize="small" sx={{ color: "error.main" }} />
                </ListItemIcon>
                Cerrar sesión
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 3, md: 4 }, maxWidth: 1440, mx: "auto" }}>
          <Outlet />
        </Box>
      </Box>

      {!isAdmin && <CartDrawer />}
    </Box>
  );
}
