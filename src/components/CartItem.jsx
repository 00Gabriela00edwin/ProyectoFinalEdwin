import { useCartContext } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { removeItem } = useCartContext();

  return (
    <div className="cart-item">
      <h4>{item.name}</h4>
      <p>Cantidad: {item.quantity}</p>
      <p>Precio: ${item.price}</p>
      <p>Subtotal: ${item.price * item.quantity}</p>
      <button className="btn btn-danger" onClick={() => removeItem(item.id)}>
        Eliminar
      </button>
    </div>
  );
};

export default CartItem;
