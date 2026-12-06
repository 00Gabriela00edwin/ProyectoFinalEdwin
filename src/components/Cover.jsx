import { useRef } from "react";
import useScrollStory from "../hooks/useScrollStory";
import logo from "../assets/logo.png";
import bombilla from "../assets/bombilla-cut.webp";

const Letters = ({ text }) =>
  [...text].map((ch, i) => (
    <span key={i} className="gl" style={{ "--i": i }}>
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));

const RIBBON = "Orfebrería artesanal ✦ Hecho a mano ✦ Alpaca y bronce ✦ ";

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

        <p className="cover__ribbon" aria-hidden="true">
          {RIBBON.repeat(4)}
        </p>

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
                  A&amp;G BOMBILLAS DE ALPACA · ORFEBRERÍA ARTESANAL · HECHO A MANO ·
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
            <img src={bombilla} alt="" fetchPriority="high" />
          </div>
        </div>

        <div className="cover__chapters">
          <div className="chapter o1">
            <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />Orfebrería artesanal</p>
            <p className="chapter__title">Bombillas de alpaca, <em className="gold-text">una por una.</em></p>
            <p className="chapter__text">Recorré el taller deslizando hacia abajo.</p>
          </div>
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
          <div className="hud__progress" aria-hidden="true">
            <span className="hud__count">
              <b className="c1">01</b><b className="c2">02</b><b className="c3">03</b>
              <small>/ 03</small>
            </span>
            <span className="hud__bar"><i /></span>
          </div>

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
