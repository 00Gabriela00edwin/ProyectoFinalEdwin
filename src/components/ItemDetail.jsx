import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";
import ZoomImage from "./ZoomImage";
import usePageMeta from "../hooks/usePageMeta";
import { getItemImage } from "../utils/images";
import { formatName, formatCategory, formatPrice } from "../utils/format";

const DEFAULT_DESCRIPTION =
  "Bombilla hecha a mano en el taller. Cada detalle fue trabajado de forma individual, por eso puede presentar pequeñas variaciones respecto a las fotos: es lo que la hace única.";

const ItemDetail = ({ product, isAdded, onAdd }) => {
  const [quantity, setQuantity] = useState(1);
  const name = formatName(product.name);
  const material = formatCategory(product.material || product.category);
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 3;
  const description = product.description || DEFAULT_DESCRIPTION;

  usePageMeta(name, `${name}: bombilla de ${material.toLowerCase()} hecha a mano. Pieza única de A&G Bombillas.`);

  // Datos estructurados para buscadores (Product)
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name,
      description,
      image: new URL(getItemImage(product.name), window.location.href).href,
      material,
      brand: { "@type": "Brand", name: "A&G Bombillas" },
      offers: {
        "@type": "Offer",
        priceCurrency: "ARS",
        price: product.price,
        availability: soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [product, name, material, description, soldOut]);

  return (
    <section className="section detail">
      <div className="container">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          {product.category && (
            <>
              <Link to={`/category/${product.category}`}>{formatCategory(product.category)}</Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span aria-current="page">{name}</span>
        </nav>

        <div className="detail__grid">
          <div className="detail__media">
            <ZoomImage src={getItemImage(product.name)} alt={name} />
            <span className="badge badge--float">Hecha a mano</span>
          </div>

          <div className="detail__info">
            <p className="eyebrow">{material} · Pieza única</p>
            <h1 className="detail__title">{name}</h1>
            <p className="detail__price">{formatPrice(product.price)}</p>

            <p className="detail__desc">{description}</p>

            {lowStock && (
              <p className="stock stock--low">
                <span className="pulse" aria-hidden="true" />
                {product.stock === 1 ? "Queda solo 1 unidad" : `Quedan solo ${product.stock} unidades`}: se hacen a mano y no se producen en serie.
              </p>
            )}
            {soldOut && <p className="stock stock--out">Esta pieza está agotada por el momento.</p>}

            {!soldOut && (
              <div className="buy">
                <ItemCount value={quantity} max={product.stock} onChange={setQuantity} />
                <button className="btn btn-gold btn-lg" onClick={() => onAdd(quantity)}>
                  Agregar al carrito
                </button>
              </div>
            )}

            {isAdded && (
              <p className="added" role="status">
                ✓ Agregada al carrito. <Link to="/cart">Ver carrito</Link>
              </p>
            )}

            <ul className="perks">
              <li><b>✦</b> Hecha a mano por un artesano</li>
              <li><b>✦</b> Pieza única: no hay dos iguales</li>
              <li><b>✦</b> Compra y entrega coordinadas por WhatsApp</li>
            </ul>

            <div className="acc-group">
              <details className="acc" name="info" open>
                <summary>Detalles de la pieza</summary>
                <div className="acc__body">
                  <dl className="specs">
                    <div><dt>Material</dt><dd>{material}</dd></div>
                    <div><dt>Elaboración</dt><dd>Artesanal, 100% a mano</dd></div>
                    <div><dt>Disponibilidad</dt><dd>{soldOut ? "Agotada" : `${product.stock} en stock`}</dd></div>
                  </dl>
                </div>
              </details>
              <details className="acc" name="info">
                <summary>Cuidados</summary>
                <div className="acc__body">
                  <p>Lavala con agua tibia y secala con un paño suave. Evitá esponjas duras y productos abrasivos. Si con el tiempo se opaca, se recupera con un paño de pulir.</p>
                </div>
              </details>
              <details className="acc" name="info">
                <summary>¿Cómo compro?</summary>
                <div className="acc__body">
                  <p>Agregás la pieza al carrito, completás tus datos y finalizás el pedido por WhatsApp. Ahí coordinamos el pago y la entrega personalmente.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItemDetail;
