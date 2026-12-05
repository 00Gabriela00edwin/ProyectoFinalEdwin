const ITEMS = [
  "Hecho a mano",
  "Pieza única",
  "Alpaca",
  "Bronce",
  "Orfebrería artesanal",
  "Sin producción en serie",
];

const Row = ({ hidden }) => (
  <ul className="marquee__row" aria-hidden={hidden || undefined}>
    {ITEMS.map((text) => (
      <li key={text}>
        <span>{text}</span>
        <i aria-hidden="true">✦</i>
      </li>
    ))}
  </ul>
);

const Marquee = () => (
  <div className="marquee" role="region" aria-label="Características de nuestras piezas">
    <div className="marquee__track">
      <Row />
      <Row hidden />
    </div>
  </div>
);

export default Marquee;
