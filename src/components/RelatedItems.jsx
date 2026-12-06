import { useEffect, useState } from "react";
import { loadFirestore } from "../firebase/load";
import ItemCard from "./ItemCard";
import Ornament from "./Ornament";
import Reveal from "./Reveal";
import SplitTitle from "./SplitTitle";

const RelatedItems = ({ currentId, category }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadFirestore()
      .then(({ db, collection, getDocs }) => getDocs(collection(db, "products")))
      .then((snap) => {
        const all = snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((p) => p.id !== currentId);
        // Primero las del mismo material
        all.sort((a, b) => Number(b.category === category) - Number(a.category === category));
        setItems(all.slice(0, 3));
      })
      .catch((err) => console.error("Error al cargar relacionados:", err));
  }, [currentId, category]);

  if (!items.length) return null;

  return (
    <section className="section related" aria-labelledby="related-title">
      <div className="container">
        <Reveal className="section-head">
          <SplitTitle id="related-title" className="section-title section-title--sm">Otras piezas del taller</SplitTitle>
          <Ornament />
        </Reveal>
        <div className="grid">
          {items.map((it, i) => (
            <ItemCard key={it.id} item={it} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedItems;
