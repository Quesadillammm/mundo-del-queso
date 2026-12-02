export const cop = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(Number(value || 0)));

export const dateShort = (value) =>
  new Date(value).toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const dateLong = (value) =>
  new Date(value).toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

export const dateTime = (value) =>
  new Date(value).toLocaleString("es-CO", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

export const categoryLabel = {
  fresco: "Fresco",
  semimadurado: "Semimadurado",
  madurado: "Madurado",
  azul: "Azul",
};

export const milkLabel = {
  vaca: "Vaca",
  oveja: "Oveja",
  cabra: "Cabra",
  bufala: "Búfala",
  mixta: "Mixta",
};

export const statusLabel = {
  pendiente: "Pendiente",
  preparando: "Preparando",
  enviado: "Enviado",
  entregado: "Entregado",
  cancelado: "Cancelado",
};

export const portionLabel = {
  pequena: "Ración pequeña",
  media: "Ración media",
  grande: "Ración grande",
};

export const portionFactor = { pequena: 1, media: 1.5, grande: 2.2 };

export const FREE_SHIPPING_FROM = 250000;
export const SHIPPING_COST = 22000;
