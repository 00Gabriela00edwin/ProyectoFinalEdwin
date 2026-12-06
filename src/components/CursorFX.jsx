import { useEffect, useRef } from "react";

const INTERACTIVE = "a,button,select,summary,input,label,[data-cursor]";
const MAGNETIC = ".btn,.cart-btn,.wa-float";

// Cursor dorado con inercia + efecto imán en botones (solo mouse; sin movimiento reducido)
const CursorFX = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    const root = document.documentElement;

    let x = -100, y = -100, rx = -100, ry = -100;
    let raf = 0;
    let magnet = null;

    const resetMagnet = (el) => {
      if (!el) return;
      el.style.setProperty("--tx", "0px");
      el.style.setProperty("--ty", "0px");
    };

    const loop = () => {
      rx += (x - rx) * 0.17;
      ry += (y - ry) * 0.17;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      root.classList.add("has-cursor");
      if (!raf) raf = requestAnimationFrame(loop);

      const target = e.target instanceof Element ? e.target : null;
      const interactive = target?.closest(INTERACTIVE);
      const text = target?.closest("[data-cursor]")?.getAttribute("data-cursor") || "";

      ring.classList.toggle("is-hover", Boolean(interactive));
      ring.classList.toggle("has-label", Boolean(text));
      if (label.textContent !== text) label.textContent = text;

      const m = target?.closest(MAGNETIC) ?? null;
      if (m !== magnet) {
        resetMagnet(magnet);
        magnet = m;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.22}px`);
        m.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.3}px`);
      }
    };

    const onLeave = () => root.classList.remove("has-cursor");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor");
      resetMagnet(magnet);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CursorFX;
