import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h3>STEP</h3>
        <p>Streetwear & sneakers ecommerce</p>
      </div>

      <div className="footer-column">
        <h4>Tienda</h4>
        <Link to="/products">Productos</Link>
        <Link to="/favorites">Favoritos</Link>
        <Link to="/cart">Carrito</Link>
      </div>

      <div className="footer-column">
        <h4>Ayuda</h4>
        <p>Envíos</p>
        <p>Cambios</p>
        <p>Contacto</p>
      </div>

      <div className="footer-column">
        <h4>Redes</h4>
        <p>Instagram</p>
        <p>TikTok</p>
        <p>YouTube</p>
      </div>
    </footer>
  );
}

export default Footer;