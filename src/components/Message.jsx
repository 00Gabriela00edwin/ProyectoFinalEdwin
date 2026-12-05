import { Link } from "react-router-dom";
import Ornament from "./Ornament";

const Message = ({ title, text, linkTo = "/", linkText = "Volver a la colección" }) => (
  <section className="section message">
    <div className="container container--narrow">
      <Ornament />
      {title && <h1 className="page-title">{title}</h1>}
      {text && <p className="section-lead">{text}</p>}
      {linkTo && <Link className="btn btn-gold btn-lg" to={linkTo}>{linkText}</Link>}
    </div>
  </section>
);

export default Message;
