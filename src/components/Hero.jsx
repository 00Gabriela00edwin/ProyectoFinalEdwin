import Seal from "./Seal";
import luna from "../assets/luna.jpg";

const SPARKLES = [
  { top: "8%", left: "-4%", size: 22, delay: "0s" },
  { top: "30%", left: "96%", size: 16, delay: "1.2s" },
  { top: "62%", left: "-8%", size: 14, delay: "2.1s" },
  { top: "88%", left: "88%", size: 24, delay: "0.6s" },
  { top: "-2%", left: "70%", size: 12, delay: "1.8s" },
];

const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero__glow" aria-hidden="true" />

    <div className="container hero__grid">
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="eyebrow__line" aria-hidden="true" />
          Orfebrería artesanal · Alpaca y bronce
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Cada bombilla es</span></span>
          <span className="line"><span><em className="gold-text">una pieza única,</em></span></span>
          <span className="line"><span>hecha a mano.</span></span>
        </h1>

        <p className="lead">
          Modeladas, cinceladas y pulidas una por una. Nada de líneas de producción:
          detrás de cada bombilla hay horas de trabajo y una mano que la pensó para tu mate.
        </p>

        <div className="hero__actions">
          <a href="#coleccion" className="btn btn-gold btn-lg">Ver la colección</a>
          <a href="#proceso" className="btn btn-ghost btn-lg">Cómo se hacen</a>
        </div>

        <ul className="hero__facts">
          <li><strong>100%</strong><span>hecho a mano</span></li>
          <li><strong>Alpaca</strong><span>y bronce</span></li>
          <li><strong>1 a 1</strong><span>sin producción en serie</span></li>
        </ul>
      </div>

      <div className="hero__visual">
        <div className="arch">
          <div className="arch__inner">
            <img src={luna} alt="Bombilla de alpaca con una luna dorada, hecha a mano" fetchPriority="high" />
            <span className="arch__shine" aria-hidden="true" />
          </div>
        </div>

        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="sparkle"
            aria-hidden="true"
            style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
          />
        ))}

        <Seal className="hero__seal" />

        <div className="hero__tag">
          <span className="pulse" aria-hidden="true" />
          Alpaca · trabajada a mano
        </div>
      </div>
    </div>

    <a href="#coleccion" className="scroll-cue" aria-label="Bajar a la colección">
      <span />
    </a>
  </section>
);

export default Hero;
