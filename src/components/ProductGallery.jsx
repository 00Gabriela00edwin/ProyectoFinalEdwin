import { useRef, useState } from "react";

// Encuadres de detalle sobre la misma foto, para piezas que tienen una sola imagen
const DETAIL_VIEWS = [
  { label: "Pieza completa", scale: 1, x: "50%", y: "40%" },
  { label: "Detalle del adorno", scale: 1.9, x: "50%", y: "52%" },
  { label: "Detalle de la terminación", scale: 2.3, x: "50%", y: "18%" },
];

/**
 * Galería de la ficha: foto principal con lupa, miniaturas y deslizamiento táctil.
 * Si el producto trae varias fotos (`images` en Firestore) se usan esas;
 * si tiene una sola, se ofrecen encuadres de detalle de esa misma foto.
 */
const ProductGallery = ({ images, alt }) => {
  const frameRef = useRef(null);
  const swipe = useRef(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  const slides =
    images.length > 1
      ? images.map((src, i) => ({ src, label: `Foto ${i + 1}`, scale: 1, x: "50%", y: "40%" }))
      : DETAIL_VIEWS.map((v) => ({ ...v, src: images[0] }));
  const slide = slides[active] ?? slides[0];

  const go = (i) => {
    setTouched(true);
    setActive((i + slides.length) % slides.length);
  };

  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = frameRef.current.getBoundingClientRect();
    frameRef.current.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
    frameRef.current.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") swipe.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (swipe.current == null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };

  return (
    <figure className={`zoom gallery${touched ? " is-touched" : ""}`} onKeyDown={onKeyDown}>
      <div
        className="zoom__frame"
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
      >
        <div
          className="gallery__view"
          style={{ "--vs": slide.scale, "--vx": slide.x, "--vy": slide.y }}
        >
          <img key={slide.src} src={slide.src} alt={`${alt}: ${slide.label.toLowerCase()}`} draggable="false" />
        </div>
        <span className="gallery__counter" aria-hidden="true">
          {active + 1} / {slides.length}
        </span>
      </div>

      <div className="gallery__thumbs" role="group" aria-label="Fotos de la pieza">
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            className="gallery__thumb"
            aria-pressed={i === active}
            aria-label={s.label}
            onClick={() => go(i)}
          >
            <img
              src={s.src}
              alt=""
              loading="lazy"
              style={{ transform: `scale(${s.scale})`, transformOrigin: `${s.x} ${s.y}` }}
            />
          </button>
        ))}
      </div>

      <figcaption>
        <span className="gallery__label">{slide.label}</span> · Pasá el mouse para ver cada detalle
      </figcaption>
    </figure>
  );
};

export default ProductGallery;
