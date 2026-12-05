import { Link } from "react-router-dom";

const Message = ({ title, text, linkTo = "/", linkText = "Volver al catálogo" }) => (
  <main>
    {title && <h2>{title}</h2>}
    {text && <p>{text}</p>}
    {linkTo && (
      <Link className="btn btn-gold" to={linkTo} style={{ marginTop: 16 }}>
        {linkText}
      </Link>
    )}
  </main>
);

export default Message;
