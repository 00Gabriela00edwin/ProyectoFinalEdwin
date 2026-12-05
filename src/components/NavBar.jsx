import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";
import logo from "../assets/logo.png";

const NavBar = () => (
  <header>
    <nav>
      <Link to="/" className="logo">
        <img src={logo} alt="Logo AYG Bombillas" />
      </Link>

      <ul className="nav-links">
        <li><NavLink to="/" end>Todas</NavLink></li>
        <li><NavLink to="/category/alpaca">Alpaca</NavLink></li>
        <li><NavLink to="/category/bronce">Bronce</NavLink></li>
      </ul>

      <CartWidget />
    </nav>
  </header>
);

export default NavBar;
