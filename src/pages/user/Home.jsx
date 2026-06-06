import { Link } from "react-router-dom";
import heroImage from "../../assets/hero-streetwear.png";
import { products } from "../../data/products";
import ProductCard from "../../components/common/ProductCard";

function Home() {
  return (
    <>
      <section
        className="home-hero"
        style={{
          backgroundImage: `linear-gradient(
            rgba(255,255,255,0.35),
            rgba(255,255,255,0.35)
          ), url(${heroImage})`,
        }}
      >
        <div className="home-hero-content">
          <h1>ARCHIVO 01: EL FUTURO DEL STREETWEAR</h1>

          <p>
            Edición exclusiva de zapatillas urbanas premium.
          </p>

          <Link to="/products" className="hero-button">
            COMPRAR COLECCIÓN
          </Link>
        </div>
      </section>

      <section className="benefits-section">
        <div className="benefit-card">
          <span>🚚</span>
          <h3>Envío gratis</h3>
          <p>En compras seleccionadas dentro del país.</p>
        </div>

        <div className="benefit-card">
          <span>🔒</span>
          <h3>Compra segura</h3>
          <p>Pagos protegidos y datos resguardados.</p>
        </div>

        <div className="benefit-card">
          <span>↩️</span>
          <h3>Devoluciones fáciles</h3>
          <p>Cambios simples dentro de los primeros días.</p>
        </div>
      </section>

      <section style={{ padding: "40px" }}>
        <h2 style={{ marginBottom: "20px" }}>
          Productos Destacados
        </h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;