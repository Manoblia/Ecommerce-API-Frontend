import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">STEP</Link>

      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/products">Productos</Link>
        <Link to="/favorites">Favoritos</Link>
        <Link to="/cart">Carrito</Link>
        <Link to="/profile">Mi cuenta</Link>
      </nav>

      <div className="nav-actions">
        <Link to="/login">Iniciar sesión</Link>
      </div>
    </header>
  );
}

export default Navbar;