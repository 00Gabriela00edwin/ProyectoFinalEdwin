import { Link } from "react-router-dom";

const OrderSuccess = ({ buyerName, orderId, whatsappUrl }) => (
  <main>
    <h2>🎉 ¡Compra finalizada con éxito!</h2>
    <h3>AHORA TENÉS UNA BOMBILLA ORIGINAL</h3>

    <div className="order-box">
      <p>Gracias por tu compra, <strong>{buyerName}</strong>.</p>
      <p>Tu <strong>ID de Orden</strong> es:</p>
      <p className="order-id">{orderId}</p>
    </div>

    <p style={{ marginBottom: 20 }}>
      Para completar tu compra, hacé clic en el botón de abajo<br />
      y enviános el pedido por WhatsApp:
    </p>

    <a className="btn btn-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
      📲 FINALIZAR PAGO EN WHATSAPP
    </a>

    <div style={{ marginTop: 30 }}>
      <Link className="link-muted" to="/">Volver al inicio</Link>
    </div>
  </main>
);

export default OrderSuccess;
