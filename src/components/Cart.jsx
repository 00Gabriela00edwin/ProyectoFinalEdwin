import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import CartItem from "./CartItem";
import Message from "./Message";
import { formatPrice } from "../utils/format";
import usePageMeta from "../hooks/usePageMeta";

const Cart = () => {
  const { cart, totalPrice, totalQuantity, clear } = useCartContext();

  usePageMeta("Tu carrito");

  if (cart.length === 0) {
    return (
      <Message
        title="Tu carrito está vacío"
        text="Todavía no elegiste ninguna pieza. Cada una es única: descubrí cuál te espera."
        linkText="Ver la colección"
      />
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">Tu carrito</h1>

        <div className="cart-layout">
          <ul className="cart-list">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>

          <aside className="summary">
            <h2>Resumen</h2>
            <dl>
              <div><dt>Piezas</dt><dd>{totalQuantity()}</dd></div>
              <div><dt>Subtotal</dt><dd>{formatPrice(totalPrice())}</dd></div>
            </dl>
            <div className="summary__total">
              <span>Total</span>
              <strong>{formatPrice(totalPrice())}</strong>
            </div>
            <p className="summary__note">El pago y la entrega se coordinan por WhatsApp al finalizar.</p>
            <Link className="btn btn-gold btn-lg btn-block" to="/checkout">Finalizar compra</Link>
            <button onClick={clear} className="link-btn link-btn--center">Vaciar carrito</button>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Cart;
