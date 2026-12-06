import Reveal from "./Reveal";
import SplitTitle from "./SplitTitle";
import { whatsappLink } from "../utils/config";
import luna from "../assets/luna.jpg";
import guitarra from "../assets/guitarra.jpg";

const POINTS = [
  "Diseños trabajados a mano, uno por uno",
  "Alpaca y bronce, materiales nobles",
  "Atención personal por WhatsApp",
];

const About = () => (
  <section id="nosotros" className="section about" aria-labelledby="about-title">
    <div className="container about__grid">
      <Reveal className="about__media">
        <div className="about__arch about__arch--a">
          <img src={luna} alt="Detalle de una bombilla de alpaca con una luna dorada" loading="lazy" />
        </div>
        <div className="about__arch about__arch--b">
          <img src={guitarra} alt="Bombillas de alpaca con guitarras doradas" loading="lazy" />
        </div>
        <span className="about__stamp" aria-hidden="true">✦ Hecho a mano ✦</span>
      </Reveal>

      <Reveal className="about__copy" delay={120}>
        <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />Sobre nosotros</p>
        <SplitTitle id="about-title" className="section-title">Detrás de cada pieza hay una mano</SplitTitle>

        <p>
          A&amp;G Bombillas es un taller de orfebrería donde las bombillas para mate se piensan, se dibujan y se
          trabajan a mano, una por una.
        </p>
        <p>
          No buscamos hacer muchas: buscamos hacer bien cada una. Por eso cada pieza tiene su propio carácter y
          las pequeñas marcas del trabajo manual que ninguna máquina podría repetir.
        </p>

        <blockquote className="about__quote">“Cada bombilla lleva algo de quien la hizo.”</blockquote>

        <ul className="about__list">
          {POINTS.map((p) => (
            <li key={p}><b aria-hidden="true">✦</b>{p}</li>
          ))}
        </ul>

        <a
          className="btn btn-ghost btn-lg"
          href={whatsappLink("Hola A&G bombillas, quiero hacer una consulta.")}
          target="_blank"
          rel="noreferrer"
        >
          Hablemos por WhatsApp
        </a>
      </Reveal>
    </div>
  </section>
);

export default About;
