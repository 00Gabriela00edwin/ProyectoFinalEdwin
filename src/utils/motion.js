import { flushSync } from "react-dom";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Espera a que exista un elemento (y, si es imagen, que esté cargada), con tope de tiempo
const waitFor = (selector, timeout = 1500) =>
  new Promise((resolve) => {
    const start = performance.now();
    const check = () => {
      const el = document.querySelector(selector);
      if (el && (el.tagName !== "IMG" || el.complete)) return resolve(el);
      if (performance.now() - start > timeout) return resolve(null);
      requestAnimationFrame(check);
    };
    check();
  });

/**
 * Abre la ficha de un producto con una View Transition: la foto de la tarjeta
 * "viaja" y se transforma en la foto grande de la ficha.
 * Si el navegador no la soporta (o se pidió menos movimiento), el Link navega normal.
 */
export function openProduct(e, { navigate, to, state, image }) {
  if (
    !document.startViewTransition ||
    reducedMotion() ||
    !image ||
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
  ) {
    return;
  }

  e.preventDefault();
  image.style.viewTransitionName = "product-media";
  let target = null;

  const transition = document.startViewTransition(async () => {
    image.style.viewTransitionName = "";
    flushSync(() => navigate(to, { state }));
    target = await waitFor(".detail__media .zoom__frame img");
    if (target) target.style.viewTransitionName = "product-media";
  });

  transition.finished.finally(() => {
    image.style.viewTransitionName = "";
    if (target) target.style.viewTransitionName = "";
  });
}

/**
 * Hace "volar" una copia de la imagen hasta el botón del carrito y lo hace rebotar.
 * Devuelve una promesa que se resuelve cuando termina la animación.
 */
export async function flyToCart(source) {
  const cart = document.querySelector(".cart-btn");
  if (!source || !cart || reducedMotion() || !source.animate) return;

  const from = source.getBoundingClientRect();
  const to = cart.getBoundingClientRect();
  if (!from.width || !to.width) return;

  const clone = source.cloneNode();
  clone.removeAttribute("style");
  clone.className = "fly-clone";
  Object.assign(clone.style, {
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  });
  document.body.appendChild(clone);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const s = Math.max(0.06, 30 / from.width);

  const flight = clone.animate(
    [
      { transform: "translate(0, 0) scale(1)", borderRadius: "24px", opacity: 1 },
      {
        offset: 0.4,
        transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 80}px) scale(${Math.max(s, 0.45)})`,
        borderRadius: "40%",
        opacity: 1,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(${s})`, borderRadius: "50%", opacity: 0.4 },
    ],
    { duration: 850, easing: "cubic-bezier(0.55, 0, 0.3, 1)", fill: "forwards" }
  );

  try {
    await flight.finished;
  } catch {
    // animación cancelada
  }
  clone.remove();

  await cart
    .animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.28)", boxShadow: "0 0 0 10px rgba(212, 175, 55, 0.18)" },
        { transform: "scale(1)" },
      ],
      { duration: 450, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
    )
    .finished.catch(() => {});
}

/**
 * Aplica un cambio de estado con View Transition: las tarjetas que quedan
 * se reacomodan con animación y las que salen se desvanecen.
 * `scope` recibe la clase "is-morphing" mientras dura (el CSS nombra a sus hijos).
 */
export function animateUpdate(update, scope) {
  if (!document.startViewTransition || reducedMotion()) {
    update();
    return;
  }
  scope?.classList.add("is-morphing");
  const transition = document.startViewTransition(() => flushSync(update));
  transition.finished.finally(() => scope?.classList.remove("is-morphing"));
}
