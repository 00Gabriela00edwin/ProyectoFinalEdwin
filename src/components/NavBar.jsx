import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";
import useCategories from "../hooks/useCategories";
import { formatCategory } from "../utils/format";
import logo from "../assets/logo.png";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const categories = useCategories();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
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
          {categories.map((c) => (
            <li key={c}><NavLink to={`/category/${c}`}>{formatCategory(c)}</NavLink></li>
          ))}
          <li><Link to="/#nosotros">Nosotros</Link></li>
        </ul>

        <CartWidget />
      </nav>
    </header>
  );
};

export default NavBar;
