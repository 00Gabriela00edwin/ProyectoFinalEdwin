export const WHATSAPP_PHONE = "5493765056586";

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
