import { createContext, useState, useContext } from 'react';

/* eslint-disable react-refresh/only-export-components */
export const CartContext = createContext();
export const useCartContext = () => useContext(CartContext);

export const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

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

  const removeItem = (id) => setCart((prev) => prev.filter((prod) => prod.id !== id));

  const clear = () => setCart([]);

  const isInCart = (id) => cart.some((prod) => prod.id === id);

  const totalQuantity = () => cart.reduce((acc, prod) => acc + prod.quantity, 0);

  const totalPrice = () => cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);

  const contextValue = {
    cart,
    addItem,
    removeItem,
    clear,
    isInCart,
    totalQuantity,
    totalPrice,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};
