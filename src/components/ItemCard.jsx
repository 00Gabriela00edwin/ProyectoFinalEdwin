import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Reveal from "./Reveal";
import { getItemImage } from "../utils/images";
import { formatName, formatCategory, formatPrice } from "../utils/format";
import { openProduct } from "../utils/motion";

// Descarga anticipada de la ficha para que la transición sea inmediata
const preloadDetail = () => import("./ItemDetailContainer");

function ItemCard({ item, index = 0 }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const navigate = useNavigate();
  const to = `/item/${item.id}`;
  const handleOpen = (e) =>
    openProduct(e, { navigate, to, state: { product: item }, image: imgRef.current });

  // Tilt 3D y reflejo de luz que siguen al mouse (solo con puntero real)
  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    ["--rx", "--ry"].forEach((p) => el.style.setProperty(p, "0deg"));
  };

  const soldOut = item.stock === 0;
  const lowStock = item.stock > 0 && item.stock <= 3;
  const name = formatName(item.name);

  return (
    <Reveal delay={(index % 3) * 110} className="card-wrap">
      <article
        ref={cardRef}
        className="card"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onPointerEnter={preloadDetail}
        onFocus={preloadDetail}
      >
        <Link to={to} onClick={handleOpen} className="card__media" aria-label={`Ver ${name}`} data-cursor="Ver">
          <img ref={imgRef} src={getItemImage(item.name)} alt={name} loading="lazy" />
          <span className="card__glare" aria-hidden="true" />
          <span className="badge">Hecha a mano</span>
          {lowStock && (
            <span className="badge badge--alert">
              {item.stock === 1 ? "Última pieza" : `Últimas ${item.stock}`}
            </span>
          )}
          {soldOut && <span className="badge badge--alert">Agotada</span>}
        </Link>

        <div className="card__body">
          <p className="card__material">{formatCategory(item.material || item.category)}</p>
          <h3 className="card__title">
            <Link to={to} onClick={handleOpen}>{name}</Link>
          </h3>
          <div className="card__foot">
            <span className="price">{formatPrice(item.price)}</span>
            <span className="card__cta" aria-hidden="true">Ver pieza <b>→</b></span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default ItemCard;
