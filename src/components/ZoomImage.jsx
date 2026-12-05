import { useRef } from "react";

// Lupa: al pasar el mouse se amplía la zona donde está el puntero
const ZoomImage = ({ src, alt }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <figure className="zoom" ref={ref} onPointerMove={handleMove}>
      <div className="zoom__frame">
        <img src={src} alt={alt} />
      </div>
      <figcaption>Pasá el mouse para ver cada detalle del trabajo manual</figcaption>
    </figure>
  );
};

export default ZoomImage;
