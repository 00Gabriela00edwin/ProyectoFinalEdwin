import Reveal from "./Reveal";
import SplitTitle from "./SplitTitle";
import Ornament from "./Ornament";

const STEPS = [
  { n: "I", title: "Boceto", text: "Cada diseño nace a mano alzada: una idea dibujada antes de tocar el metal." },
  { n: "II", title: "Modelado", text: "El metal se corta, se da forma y se une pieza por pieza." },
  { n: "III", title: "Cincelado", text: "Los detalles se trabajan con herramientas manuales: aquí aparece el carácter de cada pieza." },
  { n: "IV", title: "Pulido final", text: "Se pule hasta lograr el brillo, se revisa y queda lista para su mate." },
];

const Process = () => (
  <section id="proceso" className="section process" aria-labelledby="process-title">
    <div className="container">
      <Reveal className="section-head">
        <p className="eyebrow eyebrow--center">El taller</p>
        <SplitTitle id="process-title" className="section-title">Del metal a tu mate</SplitTitle>
        <Ornament />
        <p className="section-lead">Así nace cada bombilla, sin apuros y sin atajos.</p>
      </Reveal>

      <ol className="steps">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 130} className="step">
            <span className="step__n" aria-hidden="true">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
