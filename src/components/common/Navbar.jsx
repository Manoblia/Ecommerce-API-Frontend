import { Link } from "react-router-dom";

function Navbar() {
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
            transition: "0.3s",
          }}
        >
          Admin
        </Link>

        <Link to="/login">
          Iniciar sesión
        </Link>
      </div>
    </header>
  );
}

export default Navbar;