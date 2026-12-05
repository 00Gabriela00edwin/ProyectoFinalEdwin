import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";

const CartWidget = () => {
  const { totalQuantity } = useCartContext();
  const total = totalQuantity();

  return (
    <Link to="/cart" className="cart" aria-label={`Carrito, ${total} productos`}>
      🛒
      {total > 0 && <span className="cart-count">{total}</span>}
    </Link>
  );
};

export default CartWidget;
