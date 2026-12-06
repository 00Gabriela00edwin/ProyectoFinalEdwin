import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { loadFirestore } from "../firebase/load";
import ItemList from "./ItemList";
import SkeletonCard from "./SkeletonCard";
import Message from "./Message";
import Ornament from "./Ornament";
import Reveal from "./Reveal";
import SplitTitle from "./SplitTitle";
import usePageMeta from "../hooks/usePageMeta";
import { formatCategory, formatPrice } from "../utils/format";
import { animateUpdate } from "../utils/motion";

const SORTS = {
  destacados: { label: "Destacadas", fn: null },
  menor: { label: "Precio: menor a mayor", fn: (a, b) => a.price - b.price },
  mayor: { label: "Precio: mayor a menor", fn: (a, b) => b.price - a.price },
};

const ALL = "todas";

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sort, setSort] = useState("destacados");
  const [material, setMaterial] = useState(ALL);
  const [maxPrice, setMaxPrice] = useState(null); // null = sin tope
  const gridRef = useRef(null);

  usePageMeta(categoryId ? `Bombillas de ${categoryId}` : undefined);

  useEffect(() => {
    setLoading(true);
    setError(false);
    setMaterial(ALL);
    setMaxPrice(null);

    loadFirestore()
      .then(({ db, collection, getDocs, query, where }) => {
        const productsRef = collection(db, "products");
        return getDocs(categoryId ? query(productsRef, where("category", "==", categoryId)) : productsRef);
      })
      .then((snapshot) => setItems(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch((err) => {
        console.error("Error al cargar productos:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  // Materiales disponibles (solo en la colección completa) y rango de precios
  const materials = useMemo(
    () => (categoryId ? [] : [...new Set(items.map((i) => i.category).filter(Boolean))].sort()),
    [items, categoryId]
  );

  const priceRange = useMemo(() => {
    const prices = items.map((i) => Number(i.price) || 0);
    if (!prices.length) return null;
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return { min, max, step: Math.max(100, Math.round((max - min) / 20 / 100) * 100) };
  }, [items]);

  const visible = useMemo(() => {
    let list = items;
    if (material !== ALL) list = list.filter((i) => i.category === material);
    if (maxPrice != null) list = list.filter((i) => (Number(i.price) || 0) <= maxPrice);
    const fn = SORTS[sort].fn;
    return fn ? [...list].sort(fn) : list;
  }, [items, material, maxPrice, sort]);

  const filtered = material !== ALL || maxPrice != null;
  const change = (fn) => animateUpdate(fn, gridRef.current);
  const resetFilters = () => change(() => {
    setMaterial(ALL);
    setMaxPrice(null);
  });

  const title = categoryId ? formatCategory(categoryId) : "La colección";

  if (error) {
    return <Message title="Ups..." text="No pudimos cargar las piezas. Intentá de nuevo en unos minutos." />;
  }

  const showPrice = priceRange && priceRange.max > priceRange.min;
  const currentMax = maxPrice ?? priceRange?.max;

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
          <div className="filters" role="region" aria-label="Filtros de la colección">
            {materials.length > 1 && (
              <div className="chips" role="group" aria-label="Material">
                {[ALL, ...materials].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className="chip"
                    aria-pressed={material === m}
                    onClick={() => change(() => setMaterial(m))}
                  >
                    {m === ALL ? "Todas" : formatCategory(m)}
                    <span className="chip__count">
                      {m === ALL ? items.length : items.filter((i) => i.category === m).length}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {showPrice && (
              <label className="price-filter">
                <span className="price-filter__label">
                  Hasta <output>{formatPrice(currentMax)}</output>
                </span>
                <input
                  type="range"
                  min={priceRange.min}
                  max={priceRange.max}
                  step={priceRange.step}
                  value={currentMax}
                  style={{
                    "--fill": `${((currentMax - priceRange.min) / (priceRange.max - priceRange.min)) * 100}%`,
                  }}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setMaxPrice(v >= priceRange.max ? null : v);
                  }}
                  aria-label="Precio máximo"
                />
              </label>
            )}

            <div className="toolbar">
              <p className="toolbar__count" aria-live="polite">
                {visible.length} {visible.length === 1 ? "pieza" : "piezas"}
                {filtered && (
                  <button type="button" className="toolbar__reset" onClick={resetFilters}>
                    Limpiar filtros
                  </button>
                )}
              </p>
              <label className="toolbar__sort">
                <span>Ordenar</span>
                <select value={sort} onChange={(e) => { const v = e.target.value; change(() => setSort(v)); }}>
                  {Object.entries(SORTS).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid" role="status" aria-label="Cargando piezas">
            {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : visible.length ? (
          <ItemList items={visible} gridRef={gridRef} />
        ) : items.length ? (
          <div className="empty">
            <p>Ninguna pieza coincide con esos filtros.</p>
            <button type="button" className="btn btn-ghost" onClick={resetFilters}>Ver todas</button>
          </div>
        ) : (
          <p className="empty">Por ahora no hay piezas en esta categoría.</p>
        )}
      </div>
    </section>
  );
}
