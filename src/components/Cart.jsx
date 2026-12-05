import { useCartContext } from "../context/CartContext";
import CartItem from "./CartItem";
import Message from "./Message";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, totalPrice, clear } = useCartContext();

  if (cart.length === 0) {
    return (
      <Message
        title="🛒 Carrito vacío"
        text="Parece que no has agregado nada aún."
      />
    );
  }

  return (
    <main>
      <h2>Tu Carrito de Compras</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total de la compra: ${totalPrice().toFixed(2)}</h3>
        <button onClick={clear} className="btn btn-bronze">Vaciar carrito</button>
        <Link className="btn btn-gold" to="/checkout">Finalizar Compra</Link>
      </div>
    </main>
  );
};

export default Cart;
