import { useState } from "react";
import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { loadFirestore } from "../firebase/load";
import Loader from "./Loader";
import Message from "./Message";
import OrderSuccess from "./OrderSuccess";
import usePageMeta from "../hooks/usePageMeta";
import { whatsappLink } from "../utils/config";
import { formatName, formatPrice } from "../utils/format";

class StockError extends Error {}

const CheckoutForm = () => {
  const { cart, totalPrice, clear } = useCartContext();
  const [buyer, setBuyer] = useState({ name: "", phone: "", email: "" });
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  usePageMeta("Finalizar compra");

  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { db, collection, doc, runTransaction, serverTimestamp } = await loadFirestore();
      const total = totalPrice();
      const orderRef = doc(collection(db, "orders"));

      // Verifica el stock real, lo descuenta y crea la orden en una sola operación atómica
      await runTransaction(db, async (tx) => {
        const snaps = await Promise.all(cart.map((item) => tx.get(doc(db, "products", item.id))));

        snaps.forEach((snap, i) => {
          const item = cart[i];
          const stock = snap.exists() ? Number(snap.data().stock) || 0 : 0;
          if (stock < item.quantity) {
            throw new StockError(
              stock > 0
                ? `Solo ${stock === 1 ? "queda 1 unidad" : `quedan ${stock} unidades`} de ${formatName(item.name)}. Ajustá la cantidad en tu carrito.`
                : `${formatName(item.name)} se agotó mientras comprabas. Quitala de tu carrito para continuar.`
            );
          }
        });

        snaps.forEach((snap, i) => {
          tx.update(snap.ref, { stock: Number(snap.data().stock) - cart[i].quantity });
        });

        tx.set(orderRef, {
          buyer,
          items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
          total,
          date: serverTimestamp(),
        });
      });

      // El link se arma antes de vaciar el carrito
      const productos = cart.map((item) => `${formatName(item.name)} x${item.quantity}`).join(", ");
      const mensaje = `Hola A&G bombillas quiero finalizar el pago de mi pedido.\n\n🆔 ID: ${orderRef.id}\n👤 Cliente: ${buyer.name}\n🧉 Productos: ${productos}\n💰 Total: ${formatPrice(total)}`;
      setWhatsappUrl(whatsappLink(mensaje));
      setOrderId(orderRef.id);
      clear();
    } catch (err) {
      if (err instanceof StockError) {
        setError(err.message);
      } else {
        console.error("Error al generar la orden:", err);
        setError("No pudimos registrar tu pedido. Revisá tu conexión e intentá de nuevo.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return <OrderSuccess buyerName={buyer.name} orderId={orderId} whatsappUrl={whatsappUrl} />;
  }

  if (loading) return <Loader text="Registrando tu pedido..." />;

  if (cart.length === 0) {
    return <Message title="Tu carrito está vacío" text="Agregá una pieza antes de finalizar la compra." />;
  }

  return (
    <section className="section">
      <div className="container">
        <ol className="stepper" aria-label="Pasos de la compra">
          <li className="is-done">Carrito</li>
          <li className="is-current" aria-current="step">Tus datos</li>
          <li>WhatsApp</li>
        </ol>

        <h1 className="page-title">Finalizar compra</h1>

        <div className="cart-layout">
          <form className="form" onSubmit={handleSubmit}>
            <label>
              <span>Nombre completo</span>
              <input type="text" name="name" autoComplete="name" value={buyer.name} onChange={handleChange} required />
            </label>
            <label>
              <span>Teléfono</span>
              <input type="tel" name="phone" autoComplete="tel" value={buyer.phone} onChange={handleChange} required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" autoComplete="email" value={buyer.email} onChange={handleChange} required />
            </label>

            <button type="submit" className="btn btn-gold btn-lg btn-block">Confirmar pedido</button>

            {error && (
              <div className="form__error" role="alert">
                <p>{error}</p>
                <Link to="/cart">Revisar mi carrito</Link>
              </div>
            )}

            <p className="form__note">Al confirmar se registra tu pedido y te llevamos a WhatsApp para coordinar el pago y la entrega.</p>
          </form>

          <aside className="summary">
            <h2>Tu pedido</h2>
            <ul className="summary__list">
              {cart.map((item) => (
                <li key={item.id}>
                  <span>{formatName(item.name)} <small>× {item.quantity}</small></span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="summary__total">
              <span>Total</span>
              <strong>{formatPrice(totalPrice())}</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default CheckoutForm;
