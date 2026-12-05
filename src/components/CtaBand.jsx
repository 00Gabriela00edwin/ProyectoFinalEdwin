import Reveal from "./Reveal";
import { whatsappLink } from "../utils/config";

const CtaBand = () => (
  <section className="section cta" aria-labelledby="cta-title">
    <div className="container">
      <Reveal className="cta__box">
        <span className="corner corner--tl" aria-hidden="true" />
        <span className="corner corner--tr" aria-hidden="true" />
        <span className="corner corner--bl" aria-hidden="true" />
        <span className="corner corner--br" aria-hidden="true" />

        <p className="eyebrow eyebrow--center">Regalá algo con alma</p>
        <h2 id="cta-title" className="section-title">
          Algo que no se consigue <em className="gold-text">en ninguna góndola</em>
        </h2>
        <p className="section-lead">
          ¿Dudas sobre una pieza o querés saber cuál se adapta a tu mate? Escribinos y te ayudamos a elegir.
        </p>
        <a
          className="btn btn-gold btn-lg"
          href={whatsappLink("Hola A&G bombillas, quiero consultar por una bombilla.")}
          target="_blank"
          rel="noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </Reveal>
    </div>
  </section>
);

export default CtaBand;
