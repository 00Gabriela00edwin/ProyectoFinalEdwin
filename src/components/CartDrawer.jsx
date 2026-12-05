import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import CartItem from "./CartItem";
import Ornament from "./Ornament";
import { formatPrice } from "../utils/format";

const CartDrawer = () => {
  const { cart, drawerOpen, closeDrawer, totalPrice, totalQuantity } = useCartContext();
  const { pathname } = useLocation();
  const closeRef = useRef(null);

  useEffect(() => {
    closeDrawer();
  }, [pathname, closeDrawer]);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKey = (e) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div className={`drawer${drawerOpen ? " is-open" : ""}`} inert={!drawerOpen}>
      <div className="drawer__overlay" onClick={closeDrawer} />

      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Tu carrito">
        <header className="drawer__head">
          <h2>Tu carrito <small>({totalQuantity()})</small></h2>
          <button ref={closeRef} className="icon-btn" onClick={closeDrawer} aria-label="Cerrar carrito">✕</button>
        </header>

        {cart.length === 0 ? (
          <div className="drawer__empty">
            <Ornament />
            <p>Todavía no elegiste ninguna pieza.</p>
            <Link className="btn btn-gold" to="/" onClick={closeDrawer}>Ver la colección</Link>
          </div>
        ) : (
          <>
            <ul className="drawer__items">
              {cart.map((item) => (
                <CartItem key={item.id} item={item} compact />
              ))}
            </ul>

            <footer className="drawer__foot">
              <div className="drawer__total">
                <span>Total</span>
                <strong>{formatPrice(totalPrice())}</strong>
              </div>
              <p className="drawer__note">El pago y la entrega se coordinan por WhatsApp.</p>
              <Link className="btn btn-gold btn-block" to="/checkout">Finalizar compra</Link>
              <Link className="btn btn-ghost btn-block" to="/cart">Ver carrito completo</Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
