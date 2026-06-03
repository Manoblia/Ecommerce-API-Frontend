import { useState } from "react";
import ProductCard from "../../components/common/ProductCard";

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const clearFavorites = () => {
    localStorage.removeItem("favorites");
    setFavorites([]);
  };

  if (favorites.length === 0) {
    return (
      <section>
        <h1 style={{ marginBottom: "25px" }}>Mis Favoritos</h1>
        <div className="success-box">
          <p>No tenés productos guardados en favoritos.</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h1 style={{ marginBottom: "25px" }}>Mis Favoritos</h1>

      <button
        onClick={clearFavorites}
        style={{
          marginBottom: "25px",
          padding: "14px 22px",
          background: "#000",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Eliminar todos los favoritos
      </button>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {favorites.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Favorites;