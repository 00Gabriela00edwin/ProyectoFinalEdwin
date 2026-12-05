import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";
import { getItemImage } from "../utils/images";

const ItemDetail = ({ product, isAdded, onAdd }) => (
  <main className="item-detail">
    <div className="detail-layout">
      <img className="item-image" src={getItemImage(product.name)} alt={product.name} />

      <div className="detail-info">
        <h2>{product.name}</h2>
        <p>Material: {product.material}</p>
        <p>{product.description || "Producto de alta calidad."}</p>
        <p className="price">${product.price}</p>
        <p>Stock disponible: {product.stock}</p>

        {isAdded ? (
          <div className="after-add">
            <p>✅ Producto agregado con éxito.</p>
            <Link className="btn btn-primary" to="/cart">Ir al carrito</Link>
            <Link className="btn btn-secondary" to="/">Seguir comprando</Link>
          </div>
        ) : (
          <ItemCount stock={product.stock} initial={1} onAdd={onAdd} />
        )}
      </div>
    </div>
  </main>
);

export default ItemDetail;
