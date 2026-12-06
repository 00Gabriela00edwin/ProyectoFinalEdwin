import { useEffect, useState } from "react";
import { loadFirestore } from "../firebase/load";

let cache = null;

const loadCategories = () => {
  if (!cache) {
    cache = loadFirestore()
      .then(({ db, collection, getDocs }) => getDocs(collection(db, "products")))
      .then((snap) => [...new Set(snap.docs.map((d) => d.data().category).filter(Boolean))].sort())
      .catch((err) => {
        console.error("Error al cargar categorías:", err);
        cache = null;
        return [];
      });
  }
  return cache;
};

// Categorías que realmente tienen piezas (se cargan una sola vez)
export default function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let active = true;
    loadCategories().then((c) => active && setCategories(c));
    return () => {
      active = false;
    };
  }, []);

  return categories;
}
