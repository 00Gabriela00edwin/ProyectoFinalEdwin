import { createContext, useState, useContext, useEffect, useCallback } from "react";

/* eslint-disable react-refresh/only-export-components */
export const CartContext = createContext();
export const useCartContext = () => useContext(CartContext);

const STORAGE_KEY = "ayg-cart";

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState(loadCart);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Sin almacenamiento disponible: el carrito sigue funcionando en memoria
    }
  }, [cart]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addItem = (item, quantity) => {
    setCart((prev) => {
      const exists = prev.some((prod) => prod.id === item.id);
      if (!exists) return [...prev, { ...item, quantity }];

      // Sin mutar el estado y sin superar el stock disponible
      return prev.map((prod) =>
        prod.id === item.id
          ? { ...prod, quantity: Math.min(prod.quantity + quantity, item.stock ?? Infinity) }
          : prod
      );
    });
  };

  const setQuantity = (id, quantity) => {
    setCart((prev) =>
      prev.map((prod) =>
        prod.id === id
          ? { ...prod, quantity: Math.max(1, Math.min(quantity, prod.stock ?? Infinity)) }
          : prod
      )
    );
  };

  const removeItem = (id) => setCart((prev) => prev.filter((prod) => prod.id !== id));

  const clear = () => setCart([]);

  const isInCart = (id) => cart.some((prod) => prod.id === id);

  const totalQuantity = () => cart.reduce((acc, prod) => acc + prod.quantity, 0);

  const totalPrice = () => cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);

  const contextValue = {
    cart,
    addItem,
    setQuantity,
    removeItem,
    clear,
    isInCart,
    totalQuantity,
    totalPrice,
    drawerOpen,
    openDrawer,
    closeDrawer,
  };

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>;
};
