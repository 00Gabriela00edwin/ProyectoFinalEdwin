import { useCartContext } from "../context/CartContext";

const CartWidget = () => {
  const { totalQuantity, openDrawer } = useCartContext();
  const total = totalQuantity();

  return (
    <button type="button" className="cart-btn" onClick={openDrawer} aria-label={`Abrir carrito, ${total} productos`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      {total > 0 && <span key={total} className="cart-count">{total}</span>}
    </button>
  );
};

export default CartWidget;
