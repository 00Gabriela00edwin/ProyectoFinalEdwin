import { useState } from "react";

const ItemCount = ({ stock, initial, onAdd }) => {
  const [count, setCount] = useState(initial);

  return (
    <div className="item-actions">
      <div className="item-count">
        <button onClick={() => setCount(count - 1)} disabled={count <= 1} aria-label="Restar uno">-</button>
        <span>{count}</span>
        <button onClick={() => setCount(count + 1)} disabled={count >= stock} aria-label="Sumar uno">+</button>
      </div>
      <br />
      <button onClick={() => onAdd(count)} disabled={stock === 0}>
        Agregar al carrito ({count})
      </button>
      {stock === 0 && <p className="error-text">Sin stock</p>}
    </div>
  );
};

export default ItemCount;
