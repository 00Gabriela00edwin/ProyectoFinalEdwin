import { useEffect } from "react";

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Convierte el scroll dentro de una sección "pinned" en variables CSS (--p, --b, --e)
// con interpolación suave, y el movimiento del mouse en --mx / --my (parallax).
export default function useScrollStory(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const state = { p: 0, tp: 0, mx: 0, my: 0, tmx: 0, tmy: 0 };
    let raf = 0;

    const apply = () => {
      const { p } = state;
      const s = el.style;
      s.setProperty("--p", p.toFixed(4));
      s.setProperty("--b", Math.sin(p * Math.PI).toFixed(4));
      s.setProperty("--e", smoothstep(0.1, 0.5, p).toFixed(4));
      s.setProperty("--mx", state.mx.toFixed(4));
      s.setProperty("--my", state.my.toFixed(4));
      el.dataset.ch = p < 0.3 ? "1" : p < 0.66 ? "2" : "3";
    };

    const readScroll = () => {
      const r = el.getBoundingClientRect();
      const max = r.height - window.innerHeight;
      state.tp = max > 0 ? clamp(-r.top / max) : 0;
    };

    const tick = () => {
      state.p += (state.tp - state.p) * 0.1;
      state.mx += (state.tmx - state.mx) * 0.07;
      state.my += (state.tmy - state.my) * 0.07;

      const settled =
        Math.abs(state.tp - state.p) < 0.0004 &&
        Math.abs(state.tmx - state.mx) < 0.001 &&
        Math.abs(state.tmy - state.my) < 0.001;

      if (settled) {
        state.p = state.tp;
        state.mx = state.tmx;
        state.my = state.tmy;
      }

      apply();
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readScroll();
      kick();
    };

    const onPointer = (e) => {
      if (e.pointerType !== "mouse") return;
      state.tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      state.tmy = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    };

    readScroll();
    state.p = state.tp;
    apply();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    el.addEventListener("pointermove", onPointer);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.removeEventListener("pointermove", onPointer);
    };
  }, [ref]);
}
