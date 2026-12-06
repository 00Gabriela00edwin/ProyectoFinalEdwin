import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemList from "./ItemList";
import SkeletonCard from "./SkeletonCard";
import Message from "./Message";
import Ornament from "./Ornament";
import Reveal from "./Reveal";
import SplitTitle from "./SplitTitle";
import usePageMeta from "../hooks/usePageMeta";
import { formatCategory } from "../utils/format";

const SORTS = {
  destacados: { label: "Destacadas", fn: null },
  menor: { label: "Precio: menor a mayor", fn: (a, b) => a.price - b.price },
  mayor: { label: "Precio: mayor a menor", fn: (a, b) => b.price - a.price },
};

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sort, setSort] = useState("destacados");

  usePageMeta(categoryId ? `Bombillas de ${categoryId}` : undefined);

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

  const sorted = useMemo(() => {
    const fn = SORTS[sort].fn;
    return fn ? [...items].sort(fn) : items;
  }, [items, sort]);

  const title = categoryId ? formatCategory(categoryId) : "La colección";

  if (error) {
    return <Message title="Ups..." text="No pudimos cargar las piezas. Intentá de nuevo en unos minutos." />;
  }

  return (
    <section id="coleccion" className="section collection" aria-labelledby="collection-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">{categoryId ? "Material" : "Piezas disponibles"}</p>
          <SplitTitle id="collection-title" className="section-title">{title}</SplitTitle>
          <Ornament />
          <p className="section-lead">
            Cada bombilla es hecha a mano, una por una. Elegí la que más te represente.
          </p>
        </Reveal>

        {!loading && items.length > 0 && (
          <div className="toolbar">
            <p className="toolbar__count" aria-live="polite">
              {items.length} {items.length === 1 ? "pieza" : "piezas"}
            </p>
            <label className="toolbar__sort">
              <span>Ordenar</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(SORTS).map(([key, { label }]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        {loading ? (
          <div className="grid" role="status" aria-label="Cargando piezas">
            {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : items.length ? (
          <ItemList items={sorted} />
        ) : (
          <p className="empty">Por ahora no hay piezas en esta categoría.</p>
        )}
      </div>
    </section>
  );
}
