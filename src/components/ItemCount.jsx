const ItemCount = ({ value, max, onChange, label = "Cantidad" }) => (
  <div className="qty" role="group" aria-label={label}>
    <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Restar uno">−</button>
    <output aria-live="polite">{value}</output>
    <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Sumar uno">+</button>
  </div>
);

export default ItemCount;
