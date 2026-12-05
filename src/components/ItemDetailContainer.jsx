import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemDetail from "./ItemDetail";
import Loader from "./Loader";
import Message from "./Message";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCartContext();
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    setError(false);
    setIsAdded(false);

    getDoc(doc(db, "products", id))
      .then((res) => setProduct(res.exists() ? { id: res.id, ...res.data() } : null))
      .catch((err) => {
        console.error("Error al cargar el producto:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleOnAdd = (quantity) => {
    addItem(product, quantity);
    setIsAdded(true);
  };

  if (loading) return <Loader text="Cargando producto..." />;
  if (error) return <Message title="Ups..." text="No pudimos cargar el producto. Intentá de nuevo." />;
  if (!product) return <Message title="Producto no encontrado" text="Este producto no existe." />;

  return <ItemDetail product={product} isAdded={isAdded} onAdd={handleOnAdd} />;
};

export default ItemDetailContainer;
