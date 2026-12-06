import { Link } from "react-router-dom";
import Ornament from "./Ornament";
import useCategories from "../hooks/useCategories";
import { formatCategory } from "../utils/format";
import { whatsappLink } from "../utils/config";

const Footer = () => {
  const categories = useCategories();

  return (
    <footer className="site-footer">
      <div className="container">
        <Ornament />
        <div className="footer__grid">
          <div>
            <p className="footer__brand">A&amp;G Bombillas</p>
            <p className="footer__text">
              Orfebrería artesanal para el mate. Cada pieza se hace a mano, una por una.
            </p>
          </div>

          <nav aria-label="Colección">
            <h3>Colección</h3>
            <ul>
              <li><Link to="/">Todas las piezas</Link></li>
              {categories.map((c) => (
                <li key={c}><Link to={`/category/${c}`}>{formatCategory(c)}</Link></li>
              ))}
              <li><Link to="/#nosotros">Sobre nosotros</Link></li>
            </ul>
          </nav>

          <div>
            <h3>Contacto</h3>
            <ul>
              <li>
                <a href={whatsappLink("Hola A&G bombillas, quiero hacer una consulta.")} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </li>
              <li><Link to="/cart">Mi carrito</Link></li>
            </ul>
          </div>
        </div>

        <p className="footer__legal">
          © {new Date().getFullYear()} A&amp;G Bombillas · Página desarrollada por Gabriela Edwin
        </p>
      </div>
    </footer>
  );
};

export default Footer;
