import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "queso_cart_v2";

function readCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item) => item?._id && item?.name && item?.price != null)
      : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal =
      Math.round(
        items.reduce((sum, item) => sum + item.price * item.qty, 0) * 100
      ) / 100;

    return {
      items,
      open,
      count,
      subtotal,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      add(cheese, qty = 1) {
        setItems((current) => {
          const existing = current.find((item) => item._id === cheese._id);
          if (existing) {
            const limit = Math.max(1, cheese.stock ?? 99);
            return current.map((item) =>
              item._id === cheese._id
                ? { ...item, qty: Math.min(limit, item.qty + qty) }
                : item
            );
          }
          return [...current, { ...cheese, qty: Math.min(qty, cheese.stock ?? 99) }];
        });
        setOpen(true);
      },
      setQty(id, qty) {
        setItems((current) =>
          current
            .map((item) =>
              item._id === id
                ? { ...item, qty: Math.max(0, Math.min(qty, item.stock ?? 99)) }
                : item
            )
            .filter((item) => item.qty > 0)
        );
      },
      remove(id) {
        setItems((current) => current.filter((item) => item._id !== id));
      },
      clear() {
        setItems([]);
      },
    };
  }, [items, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}
