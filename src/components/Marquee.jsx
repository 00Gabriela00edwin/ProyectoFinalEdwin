import { useEffect, useRef } from "react";

const WORDS = [
  { text: "Hecho a mano", outline: false },
  { text: "Pieza única", outline: true },
  { text: "Alpaca", outline: false },
  { text: "Bronce", outline: true },
  { text: "Orfebrería", outline: false },
  { text: "Sin molde", outline: true },
];

const Row = ({ hidden }) => (
  <ul className="bigmarquee__row" aria-hidden={hidden || undefined}>
    {WORDS.map((w) => (
      <li key={w.text}>
        <span className={w.outline ? "is-outline" : undefined}>{w.text}</span>
        <i aria-hidden="true">✦</i>
      </li>
    ))}
  </ul>
);

// Cinta gigante: avanza sola y reacciona a la velocidad y dirección del scroll
const Marquee = () => {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let raf = 0;

    const tick = () => {
      const y = window.scrollY;
      velocity += (y - lastY - velocity) * 0.1;
      lastY = y;

      const half = track.scrollWidth / 2;
      x -= 1.1 + velocity * 0.55;
      if (x <= -half) x += half;
      if (x > 0) x -= half;

      const skew = Math.max(-12, Math.min(12, velocity * -0.35));
      track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
      raf = requestAnimationFrame(tick);
    };

    // Solo corre mientras es visible
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        lastY = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    });
    observer.observe(wrap);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="bigmarquee" role="region" aria-label="Características de nuestras piezas">
      <div ref={trackRef} className="bigmarquee__track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
};

export default Marquee;
