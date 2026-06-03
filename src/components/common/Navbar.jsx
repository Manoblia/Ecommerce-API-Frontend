import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const updateCounts = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    setFavoritesCount(favorites.length);

    const totalCartItems = cart.reduce(
      (acc, item) => acc + item.quantity,
      0
    );

    setCartCount(totalCartItems);
  };

  useEffect(() => {
    updateCounts();

    window.addEventListener("storage", updateCounts);
    window.addEventListener("click", updateCounts);

    return () => {
      window.removeEventListener("storage", updateCounts);
      window.removeEventListener("click", updateCounts);
    };
  }, []);

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        STEP
      </Link>

      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/products">Productos</Link>
        <Link to="/favorites">
          Favoritos ({favoritesCount})
        </Link>
        <Link to="/cart">
          Carrito ({cartCount})
        </Link>
        <Link to="/profile">Mi cuenta</Link>
      </nav>

      <div className="nav-actions">
        <Link to="/login">Iniciar sesión</Link>
      </div>
    </header>
  );
}

export default Navbar;