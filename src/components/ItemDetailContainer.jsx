import { useState, useEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { loadFirestore } from "../firebase/load";
import ItemDetail from "./ItemDetail";
import RelatedItems from "./RelatedItems";
import Loader from "./Loader";
import Message from "./Message";
import { flyToCart } from "../utils/motion";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const { state } = useLocation();
  // Si venimos desde una tarjeta, mostramos la pieza al instante (la transición lo necesita)
  // y luego refrescamos los datos (stock, precio) desde Firestore.
  const preset = state?.product?.id === id ? state.product : null;
  const [product, setProduct] = useState(preset);
  const [loading, setLoading] = useState(!preset);
  const [error, setError] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem, openDrawer } = useCartContext();
  const adding = useRef(false);

  // <main> se remonta en cada cambio de ruta, así que el estado inicial ya corresponde a este id
  useEffect(() => {
    setError(false);
    setIsAdded(false);

    loadFirestore()
      .then(({ db, doc, getDoc }) => getDoc(doc(db, "products", id)))
      .then((res) => setProduct(res.exists() ? { id: res.id, ...res.data() } : null))
      .catch((err) => {
        console.error("Error al cargar el producto:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleOnAdd = async (quantity, source) => {
    if (adding.current) return;
    adding.current = true;
    // La foto vuela hasta el carrito; al llegar, se suma y se abre el carrito
    await flyToCart(source || document.querySelector(".detail__media .zoom__frame img"));
    addItem(product, quantity);
    setIsAdded(true);
    openDrawer();
    adding.current = false;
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
