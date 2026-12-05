import Reveal from "./Reveal";
import Ornament from "./Ornament";

const VALUES = [
  {
    title: "Hecha a mano",
    text: "Cada pieza se trabaja manualmente, detalle por detalle. No sale de un molde ni de una máquina.",
    icon: (
      <path d="M12 3c2 3 5 4 5 8a5 5 0 0 1-10 0c0-4 3-5 5-8zM8 20h8M10 17h4" />
    ),
  },
  {
    title: "Única en el mundo",
    text: "Las pequeñas variaciones son la firma del artesano: no existen dos bombillas exactamente iguales.",
    icon: (
      <path d="M12 2l2.6 6.4L21 9.3l-5 4.4 1.5 6.6L12 17l-5.5 3.3L8 13.7 3 9.3l6.4-.9z" />
    ),
  },
  {
    title: "Materiales nobles",
    text: "Alpaca y bronce, pulidos hasta lograr ese brillo cálido que mejora con los años de uso.",
    icon: (
      <path d="M6 3h12l3 6-9 12L3 9zM3 9h18M9 3l3 18M15 3l-3 18" />
    ),
  },
];

const Craft = () => (
  <section className="section craft" aria-labelledby="craft-title">
    <div className="container">
      <Reveal className="section-head">
        <p className="eyebrow eyebrow--center">Orfebrería de verdad</p>
        <h2 id="craft-title" className="section-title">
          No es un producto industrial.<br />
          <em className="gold-text">Es una obra pequeña.</em>
        </h2>
        <Ornament />
        <p className="section-lead">
          En un mundo de cosas hechas en serie, elegimos el camino lento: trabajar el metal con las manos,
          una bombilla a la vez.
        </p>
      </Reveal>

      <div className="craft__grid">
        {VALUES.map((v, i) => (
          <Reveal as="article" key={v.title} delay={i * 120} className="value">
            <svg viewBox="0 0 24 24" className="value__icon" aria-hidden="true">{v.icon}</svg>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Craft;
