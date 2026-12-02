import { createTheme, alpha } from "@mui/material/styles";

const wine = "#6E2A2A";
const gold = "#C79A4B";
const ink = "#2B1C14";
const cream = "#F7F1E6";
const paper = "#FFFDF7";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: wine,
      light: "#8E4141",
      dark: "#4A1A1A",
      contrastText: "#FFF8EC",
    },
    secondary: {
      main: gold,
      light: "#E3C27E",
      dark: "#9E752F",
      contrastText: "#2A1A12",
    },
    background: { default: cream, paper },
    text: { primary: ink, secondary: "#6E5B4D" },
    divider: "rgba(43, 28, 20, 0.12)",
    success: { main: "#5C7A4A" },
    warning: { main: "#C08A2E" },
    error: { main: "#A93A2E" },
    info: { main: "#4E6E7A" },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: "'Manrope Variable', 'Manrope', system-ui, sans-serif",
    h1: {
      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.02,
    },
    h2: {
      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.08,
    },
    h3: {
      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    h4: {
      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
      fontWeight: 600,
    },
    h5: {
      fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
      fontWeight: 600,
    },
    h6: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 700, letterSpacing: "0.02em" },
    button: { fontWeight: 700, letterSpacing: "0.01em" },
    overline: {
      fontWeight: 800,
      letterSpacing: "0.22em",
      fontSize: "0.7rem",
    },
    body1: { lineHeight: 1.7 },
    body2: { lineHeight: 1.65 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
        body: {
          backgroundColor: cream,
          color: ink,
          WebkitFontSmoothing: "antialiased",
        },
        "::selection": { backgroundColor: alpha(gold, 0.45) },
        "*::-webkit-scrollbar": { width: 10, height: 10 },
        "*::-webkit-scrollbar-thumb": {
          backgroundColor: alpha(ink, 0.22),
          borderRadius: 8,
        },
        "*::-webkit-scrollbar-track": { backgroundColor: "transparent" },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 999,
          paddingInline: 22,
          minHeight: 44,
          fontSize: "0.92rem",
        },
        containedPrimary: {
          "&:hover": { backgroundColor: "#7C3434" },
        },
        outlined: { borderWidth: 1.5, "&:hover": { borderWidth: 1.5 } },
        sizeLarge: { minHeight: 52, paddingInline: 30, fontSize: "1rem" },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: "1px solid rgba(43, 28, 20, 0.08)",
          boxShadow: "0 24px 48px -34px rgba(43, 28, 20, 0.38)",
          backgroundImage: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
        rounded: { borderRadius: 20 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 700 },
      },
    },
    MuiTextField: { defaultProps: { variant: "outlined" } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 12, backgroundColor: "#FFFDF8" },
        notchedOutline: { borderColor: "rgba(43,28,20,0.18)" },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 24, border: "1px solid rgba(43,28,20,0.08)" },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          textTransform: "uppercase",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          fontWeight: 800,
          color: "#6E5B4D",
          backgroundColor: "#F3EAD9",
          borderBottom: "1px solid rgba(43,28,20,0.1)",
        },
        root: { borderBottom: "1px solid rgba(43,28,20,0.07)" },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: "'Cormorant Garamond Variable', Georgia, serif",
          fontWeight: 600,
          fontSize: "1.9rem",
        },
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        tooltip: { backgroundColor: "#3A2418", fontSize: "0.78rem" },
        arrow: { color: "#3A2418" },
      },
    },
    MuiListItemButton: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
  },
});

export const categoryStyles = {
  fresco: { label: "Fresco", color: "#4E7A6A", background: "#E4F0EA" },
  semimadurado: { label: "Semimadurado", color: "#9B7220", background: "#F7EBCF" },
  madurado: { label: "Madurado", color: "#8A4B2A", background: "#F6E3D5" },
  azul: { label: "Azul", color: "#4A5C7A", background: "#E4E9F3" },
};

export const milkStyles = {
  vaca: "Vaca",
  oveja: "Oveja",
  cabra: "Cabra",
  bufala: "Búfala",
  mixta: "Mixta",
};

export const statusStyles = {
  pendiente: { label: "Pendiente", color: "#9B7220", background: "#F7EBCF" },
  preparando: { label: "Preparando", color: "#8A5A1E", background: "#F9E5C8" },
  enviado: { label: "Enviado", color: "#2F5E7A", background: "#DDEBF3" },
  entregado: { label: "Entregado", color: "#4E6B3C", background: "#E3EEDA" },
  cancelado: { label: "Cancelado", color: "#8E3A30", background: "#F3DFDB" },
};

export const wineColors = wine;
export const goldColors = gold;
