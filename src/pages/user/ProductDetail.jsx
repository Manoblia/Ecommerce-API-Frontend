import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../../data/products";

function ProductDetail() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState(null);

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return <h2>Producto no encontrado</h2>;
  }

  const sizes = [39, 40, 41, 42];

  return (
    <section className="product-detail">
      <div className="product-detail-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-detail-info">
        <p className="product-brand">
          {product.brand}
        </p>

        <h1>{product.name}</h1>

        <h2>
          ${product.price.toLocaleString()}
        </h2>

        <p className="detail-description">
          {product.description}
        </p>

        <div className="sizes">
          <p>Seleccionar talle</p>

          <div>
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() =>
                  setSelectedSize(size)
                }
                style={{
                  background:
                    selectedSize === size
                      ? "#000"
                      : "#fff",
                  color:
                    selectedSize === size
                      ? "#fff"
                      : "#111",
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <Link
          to="/cart"
          className="detail-button"
        >
          Añadir al carrito
        </Link>

        <Link
          to="/products"
          className="back-link"
        >
          Volver a productos
        </Link>
      </div>
    </section>
  );
}

export default ProductDetail;