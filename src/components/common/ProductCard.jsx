import { useState } from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    return favorites.some((item) => item.id === product.id);
  });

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
      <button
        onClick={toggleFavorite}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          width: "38px",
          height: "38px",
          background: "#fff",
          color: "#111",
          border: "1px solid #ccc",
          fontSize: "22px",
          cursor: "pointer",
          zIndex: 10,
        }}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <p className="product-brand">{product.brand}</p>
        <h3>{product.name}</h3>

        <p className="product-price">
          ARS {product.price.toLocaleString("es-AR")}
        </p>

        <Link to={`/product/${product.id}`} className="product-button">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;