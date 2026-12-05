import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";
import logo from "../assets/logo.png";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="announce">
        <p>✦ Hecho a mano · Coordinamos tu pedido por WhatsApp ✦</p>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="scroll-progress" aria-hidden="true" />
        <nav className="nav" aria-label="Principal">
          <Link to="/" className="brand" aria-label="A&G Bombillas, inicio">
            <img src={logo} alt="" className="brand__img" />
            <span className="brand__text">
              <strong>A&amp;G</strong>
              <small>Bombillas de alpaca</small>
            </span>
          </Link>

          <ul className="nav-links">
            <li><NavLink to="/" end>Colección</NavLink></li>
            <li><NavLink to="/category/alpaca">Alpaca</NavLink></li>
            <li><NavLink to="/category/bronce">Bronce</NavLink></li>
          </ul>

          <CartWidget />
        </nav>
      </header>
    </>
  );
};

export default NavBar;
