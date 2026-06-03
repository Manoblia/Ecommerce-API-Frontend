import { products } from "../../data/products";
import ProductCard from "../../components/common/ProductCard";

function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-content">
          <h1>ARCHIVO 01: EL FUTURO DEL STREETWEAR</h1>
          <p>Edición exclusiva de zapatillas urbanas premium.</p>
          <button>Comprar colección</button>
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
          {products.map((product) => (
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