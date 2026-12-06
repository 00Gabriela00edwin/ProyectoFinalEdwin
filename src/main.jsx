

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./App.css";

// "/ProyectoFinalEdwin" en GitHub Pages, "/" en Vercel (lo define vite.config.js)
const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

ReactDOM.createRoot(document.getElementById("root")).render(
  
  <BrowserRouter basename={BASENAME}>
    <App />
  </BrowserRouter>
);
