import { useState } from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    return favorites.some((item) => item.id === product.id);
  });

  const hasDiscount = product.discount;
  const finalPrice = hasDiscount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      const updatedFavorites = favorites.filter(
        (item) => item.id !== product.id
      );
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      setIsFavorite(false);
    } else {
      const updatedFavorites = [...favorites, product];
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      setIsFavorite(true);
    }
  };

  return (
    <article className="product-card" style={{ position: "relative" }}>
      {hasDiscount && (
        <span className="discount-badge">{product.discount}% OFF</span>
      )}

      <button
        onClick={toggleFavorite}
        className="favorite-button"
        style={{
          color: isFavorite ? "#d60000" : "#111",
        }}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <p className="product-brand">{product.brand}</p>

        <h3>{product.name}</h3>

        {hasDiscount ? (
          <>
            <p className="old-price">
              ARS {product.price.toLocaleString("es-AR")}
            </p>
            <p className="product-price">
              ARS {finalPrice.toLocaleString("es-AR")}
            </p>
          </>
        ) : (
          <p className="product-price">
            ARS {product.price.toLocaleString("es-AR")}
          </p>
        )}

        <Link to={`/product/${product.id}`} className="product-button">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;