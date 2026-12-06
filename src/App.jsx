import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import Home from "./components/Home";
import ItemListContainer from "./components/ItemListContainer";
import Loader from "./components/Loader";
import CartDrawer from "./components/CartDrawer";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import CursorFX from "./components/CursorFX";
import { CartContextProvider } from "./context/CartContext";
import "./App.css";

// Páginas secundarias: se descargan solo cuando se visitan
const ItemDetailContainer = lazy(() => import("./components/ItemDetailContainer"));
const Cart = lazy(() => import("./components/Cart"));
const CheckoutForm = lazy(() => import("./components/CheckoutForm"));

function App() {
  const { pathname } = useLocation();

  return (
    <CartContextProvider>
      <ScrollToTop />
      <NavBar />
      <main id="contenido" className="page" key={pathname}>
        <Suspense fallback={<Loader text="Cargando..." />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:categoryId" element={<ItemListContainer />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckoutForm />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
      <CursorFX />
    </CartContextProvider>
  );
}

export default App;
