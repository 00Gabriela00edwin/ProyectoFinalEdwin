import bombillamessi from "../assets/messi.jpg";
import bombillaluna from "../assets/luna.jpg";
import bombillacorazon from "../assets/corazon.jpg";
import bombillapesca from "../assets/pesca.jpg";
import bombillaguitarra from "../assets/guitarra.jpg";
import bombillagato from "../assets/gato.jpg";
import logo from "../assets/logo.webp";

const IMAGE_MAP = {
  "bombilla messi": bombillamessi,
  "bombilla luna": bombillaluna,
  "bombilla corazon": bombillacorazon,
  "bombilla pesca": bombillapesca,
  "bombilla guitarra": bombillaguitarra,
  "bombilla gato": bombillagato,
};

export const getItemImage = (name = "") =>
  IMAGE_MAP[name.trim().toLowerCase()] || logo;
