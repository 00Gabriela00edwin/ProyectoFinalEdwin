import { useEffect } from "react";

const BRAND = "A&G Bombillas";
const DEFAULT_DESCRIPTION =
  "A&G Bombillas: orfebrería artesanal para el mate. Bombillas de alpaca y bronce hechas a mano, una por una.";

// Título y descripción por página (pestañas, historial y al compartir)
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · ${BRAND}` : `${BRAND} · Orfebrería artesanal`;

    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", description || DEFAULT_DESCRIPTION);

    return () => meta?.setAttribute("content", DEFAULT_DESCRIPTION);
  }, [title, description]);
}
