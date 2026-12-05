import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemList from "./ItemList";
import Loader from "./Loader";
import Message from "./Message";

export default function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    const productsRef = collection(db, "products");
    const q = categoryId ? query(productsRef, where("category", "==", categoryId)) : productsRef;

    getDocs(q)
      .then((snapshot) => setItems(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch((err) => {
        console.error("Error al cargar productos:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <Loader text="Cargando productos..." />;
  if (error) return <Message title="Ups..." text="No pudimos cargar los productos. Intentá de nuevo." />;
  if (!items.length) return <Message title="Sin productos" text="No hay productos para esta categoría." />;

  return (
    <main>
      <h2>{categoryId ? `${greeting}: ${categoryId.charAt(0).toUpperCase()}${categoryId.slice(1)}` : greeting}</h2>
      <ItemList items={items} />
    </main>
  );
}
