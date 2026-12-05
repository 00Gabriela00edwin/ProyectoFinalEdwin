import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import ItemCount from "./ItemCount";
import { getItemImage } from "../utils/images";
import { formatName, formatPrice } from "../utils/format";

const CartItem = ({ item, compact = false }) => {
  const { removeItem, setQuantity } = useCartContext();
  const name = formatName(item.name);

  return (
    <li className={`cart-item${compact ? " cart-item--compact" : ""}`}>
      <Link to={`/item/${item.id}`} className="cart-item__img">
        <img src={getItemImage(item.name)} alt={name} />
      </Link>

      <div className="cart-item__info">
        <h4><Link to={`/item/${item.id}`}>{name}</Link></h4>
        <p className="cart-item__unit">{formatPrice(item.price)} c/u</p>
        <div className="cart-item__controls">
          <ItemCount
            value={item.quantity}
            max={item.stock ?? Infinity}
            onChange={(q) => setQuantity(item.id, q)}
            label={`Cantidad de ${name}`}
          />
          <button type="button" className="link-btn" onClick={() => removeItem(item.id)}>
            Quitar
          </button>
        </div>
      </div>

      <p className="cart-item__subtotal">{formatPrice(item.price * item.quantity)}</p>
    </li>
  );
};

export default CartItem;
