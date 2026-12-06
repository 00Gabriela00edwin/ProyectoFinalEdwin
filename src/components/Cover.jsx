import { useRef } from "react";
import useScrollStory from "../hooks/useScrollStory";
import logo from "../assets/logo.webp";
import bombilla from "../assets/bombilla-cut.webp";
import bombilla240 from "../assets/bombilla-cut-240.webp";
import bombilla172 from "../assets/bombilla-cut-172.webp";

// La bombilla mide de ancho el 13 % de su alto: 88vh de alto en celular (≈ 11,5vh de ancho) y 128vh
// en pantallas grandes (≈ 17vh); el scroll la agranda hasta un 18 %, de ahí 14vh y 20vh.
// Cada pantalla descarga la versión que necesita, no siempre la de 344 px.
const BOMBILLA_SRCSET = `${bombilla172} 172w, ${bombilla240} 240w, ${bombilla} 344w`;
const BOMBILLA_SIZES = "(max-width: 720px) 14vh, 20vh";

const Letters = ({ text }) =>
  [...text].map((ch, i) => (
    <span key={i} className="gl" style={{ "--i": i }}>
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));

const SPARKLES = [
  { top: "22%", left: "12%", size: 20, delay: "0s" },
  { top: "70%", left: "20%", size: 14, delay: "1.1s" },
  { top: "30%", left: "86%", size: 24, delay: "0.5s" },
  { top: "62%", left: "78%", size: 16, delay: "1.8s" },
  { top: "16%", left: "60%", size: 12, delay: "2.4s" },
];

const Cover = () => {
  const ref = useRef(null);
  useScrollStory(ref);

  return (
    <section ref={ref} className="cover" data-ch="1" aria-label="Portada">
      <div className="cover__stage">
        <h1 className="sr-only">A&amp;G Bombillas: bombillas de alpaca hechas a mano</h1>

        <div className="cover__bg" aria-hidden="true" />

        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="sparkle"
            aria-hidden="true"
            style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
          />
        ))}

        <div className="cover__logo">
          <svg className="logo__ring" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <path id="ring-path" d="M200,200 m-186,0 a186,186 0 1,1 372,0 a186,186 0 1,1 -372,0" />
              <linearGradient id="ring-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f6e3a1" />
                <stop offset="0.5" stopColor="#d4af37" />
                <stop offset="1" stopColor="#9a7420" />
              </linearGradient>
            </defs>
            <g className="logo__ring-text">
              <text fill="url(#ring-gold)" fontSize="19" letterSpacing="5" fontWeight="700" fontFamily="Manrope, sans-serif">
                <textPath href="#ring-path" textLength="1160" lengthAdjust="spacing">
                  ORFEBRERÍA ARTESANAL · HECHO A MANO · PIEZA ÚNICA · ALPACA Y BRONCE ·
                </textPath>
              </text>
            </g>
          </svg>
          <img className="logo__img" src={logo} alt="Logo de A&G Bombillas de alpaca" />
        </div>

        <div className="cover__words" aria-hidden="true">
          <p className="gw gw--1 o1">
            <span className="w-d"><Letters text="BOMBILLAS" /></span>
            <span className="w-m"><Letters text="A&G" /></span>
          </p>
          <p className="gw gw--2 o2">
            <span className="w-d"><Letters text="A MANO" /></span>
            <span className="w-m"><Letters text="MANO" /></span>
          </p>
          <p className="gw gw--3 o3">
            <span className="w-d"><Letters text="ÚNICAS" /></span>
            <span className="w-m"><Letters text="ÚNICA" /></span>
          </p>
        </div>

        <div className="cover__bombilla" aria-hidden="true">
          <div className="bomb__mover">
            <span className="bomb__glow" />
            <img src={bombilla} srcSet={BOMBILLA_SRCSET} sizes={BOMBILLA_SIZES} width="344" height="2653" alt="" fetchPriority="high" />
          </div>
        </div>

        <div className="cover__chapters">
          <div className="chapter o2">
            <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />Hecho a mano</p>
            <p className="chapter__title">Cada detalle, <em className="gold-text">cincelado</em> por un artesano.</p>
            <p className="chapter__text">Sin moldes industriales ni producción en serie.</p>
          </div>
          <div className="chapter chapter--end o3">
            <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />Pieza única</p>
            <p className="chapter__title">Una bombilla que <em className="gold-text">no existe</em> en ninguna góndola.</p>
            <p className="chapter__text">Elegí la tuya: no hay dos iguales.</p>
          </div>
        </div>

        <div className="cover__hud">
          <span className="hud__cue" aria-hidden="true">
            <span className="hud__mouse"><i /></span>
            Deslizá
          </span>

          <a href="#coleccion" className="btn btn-ghost hud__cta">Ver la colección ↓</a>
        </div>
      </div>
    </section>
  );
};

export default Cover;
