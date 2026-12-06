import Message from "./Message";
import usePageMeta from "../hooks/usePageMeta";

const NotFound = () => {
  usePageMeta("Página no encontrada");

  return (
    <Message
      title="Esta página no existe"
      text="Quizás el enlace cambió o la pieza ya no está. Volvé a la colección y seguí explorando."
    />
  );
};

export default NotFound;
