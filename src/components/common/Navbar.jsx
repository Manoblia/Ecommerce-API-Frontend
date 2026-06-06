import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);

  const updateUser = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);
  };

  useEffect(() => {
    updateUser();

    window.addEventListener("storage", updateUser);
    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("userUpdated", updateUser);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("userUpdated"));
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        STEP
      </Link>

      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/products">Productos</Link>
        <Link to="/favorites">Favoritos</Link>
        <Link to="/cart">Carrito</Link>
        <Link to="/profile">Mi cuenta</Link>
      </nav>

      <div
        className="nav-actions"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <Link
          to="/admin-login"
          style={{
            padding: "8px 14px",
            border: "1px solid #111",
            borderRadius: "4px",
          }}
        >
          Admin
        </Link>

        {user?.logged ? (
          <>
            <Link to="/profile">Hola, {user.email}</Link>

            <button
              onClick={logout}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login">Iniciar sesión</Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;