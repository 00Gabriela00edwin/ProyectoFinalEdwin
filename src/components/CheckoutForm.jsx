import { useState } from "react";
import { useCartContext } from "../context/CartContext";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp, doc, updateDoc } from "firebase/firestore";
import Loader from "./Loader";
import Message from "./Message";
import OrderSuccess from "./OrderSuccess";
import { whatsappLink } from "../utils/config";
import { formatName, formatPrice } from "../utils/format";

const CheckoutForm = () => {
  const { cart, totalPrice, clear } = useCartContext();
  const [buyer, setBuyer] = useState({ name: "", phone: "", email: "" });
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const total = totalPrice();
      const order = {
        buyer,
        items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        total,
        date: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "orders"), order);

      // El link se arma antes de vaciar el carrito
      const productos = cart.map((item) => `${formatName(item.name)} x${item.quantity}`).join(", ");
      const mensaje = `Hola A&G bombillas quiero finalizar el pago de mi pedido.\n\n🆔 ID: ${docRef.id}\n👤 Cliente: ${buyer.name}\n🧉 Productos: ${productos}\n💰 Total: ${formatPrice(total)}`;
      setWhatsappUrl(whatsappLink(mensaje));
      setOrderId(docRef.id);

      await Promise.all(
        cart.map((item) =>
          updateDoc(doc(db, "products", item.id), { stock: item.stock - item.quantity })
        )
      );

      clear();
    } catch (error) {
      console.error("Error al generar la orden:", error);
      alert("Hubo un error al procesar la compra. Inténtalo de nuevo.");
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
