const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export const formatPrice = (n) => priceFormatter.format(Number(n) || 0);

const DISPLAY_NAMES = {
  "bombilla corazon": "Bombilla Corazón",
};

export const formatName = (name = "") => {
  const clean = name.trim();
  return (
    DISPLAY_NAMES[clean.toLowerCase()] ||
    clean.replace(/(^|\s)\p{L}/gu, (c) => c.toUpperCase())
  );
};

export const formatCategory = (c = "") => c.charAt(0).toUpperCase() + c.slice(1);
