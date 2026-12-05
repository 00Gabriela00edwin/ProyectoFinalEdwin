import { useState } from "react";
import { useCartContext } from "../context/CartContext";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp, doc, updateDoc } from "firebase/firestore";
import Loader from "./Loader";
import Message from "./Message";
import OrderSuccess from "./OrderSuccess";

const WHATSAPP_PHONE = "5493765056586";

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
      const productos = cart.map((item) => `${item.name} x${item.quantity}`).join(", ");
      const mensaje = `Hola A&G bombillas quiero finalizar el pago de mi pedido.\n\n🆔 ID: ${docRef.id}\n👤 Cliente: ${buyer.name}\n🧉 Productos: ${productos}\n💰 Total: $${total}`;
      setWhatsappUrl(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(mensaje)}`);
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

  if (loading) return <Loader text="Procesando compra..." />;

  if (cart.length === 0) {
    return <Message title="Carrito vacío" text="Agregá productos antes de finalizar la compra." />;
  }

  return (
    <main>
      <h2>FINALIZAR COMPRA</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre Completo"
          autoComplete="name"
          value={buyer.name}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Teléfono"
          autoComplete="tel"
          value={buyer.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          value={buyer.email}
          onChange={handleChange}
          required
        />

        <h3>Total a pagar: ${totalPrice()}</h3>

        <button type="submit" className="btn btn-gold">Confirmar Compra</button>
      </form>
    </main>
  );
};

export default CheckoutForm;
