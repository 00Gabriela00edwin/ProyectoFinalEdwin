import { Link } from "react-router-dom";
import { getItemImage } from "../utils/images";

function ItemCard({ item }) {
  return (
    <div className="card">
      <img className="item-image" src={getItemImage(item.name)} alt={item.name} loading="lazy" />
      <h3>{item.name}</h3>
      <p>{item.material}</p>
      <p className="price">${item.price}</p>
      <Link to={`/item/${item.id}`} className="item-button">Ver detalle</Link>
    </div>
  );
}

export default ItemCard;
