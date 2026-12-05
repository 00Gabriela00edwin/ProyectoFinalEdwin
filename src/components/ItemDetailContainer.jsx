import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemDetail from "./ItemDetail";
import RelatedItems from "./RelatedItems";
import Loader from "./Loader";
import Message from "./Message";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem, openDrawer } = useCartContext();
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
    openDrawer();
  };

  if (loading) return <Loader text="Preparando la pieza..." />;
  if (error) return <Message title="Ups..." text="No pudimos cargar la pieza. Intentá de nuevo." />;
  if (!product) return <Message title="Pieza no encontrada" text="Esta bombilla no existe o ya no está disponible." />;

  return (
    <>
      <ItemDetail product={product} isAdded={isAdded} onAdd={handleOnAdd} />
      <RelatedItems currentId={product.id} category={product.category} />
    </>
  );
};

export default ItemDetailContainer;
