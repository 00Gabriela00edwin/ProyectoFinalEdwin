import { Link } from "react-router-dom";
import gracias from "../assets/gracias.png";

const OrderSuccess = ({ buyerName, orderId, whatsappUrl }) => (
  <section className="section success">
    <div className="container container--narrow">
      <img className="success__plate" src={gracias} alt="¡Gracias por su compra! ¡Que disfrutes tu mate!" />

      <p className="eyebrow eyebrow--center">Pedido registrado</p>
      <h1 className="page-title">¡Gracias, {buyerName.split(" ")[0]}!</h1>
      <p className="section-lead">
        Ya tenés tu bombilla original. Falta un último paso: envianos el pedido por WhatsApp para coordinar el pago y la entrega.
      </p>

      <div className="order-box">
        <span>Número de orden</span>
        <strong className="order-id">{orderId}</strong>
      </div>

      <a className="btn btn-whatsapp btn-lg" href={whatsappUrl} target="_blank" rel="noreferrer">
        Finalizar pago en WhatsApp
      </a>

      <p><Link className="link-muted" to="/">Volver al inicio</Link></p>
    </div>
  </section>
);

export default OrderSuccess;
