import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "../../data/products";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState(null);
  const [message, setMessage] = useState("");

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Producto no encontrado</h2>;

  const sizes = [39, 40, 41, 42];

  const hasDiscount = product.discount;
  const finalPrice = hasDiscount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const addToCart = () => {
    if (!selectedSize) {
      setMessage("Seleccioná un talle antes de agregar al carrito.");
      return;
    }

    const currentCart = JSON.parse(localStorage.getItem("cart")) || [];

    const productInCart = currentCart.find(
      (item) => item.id === product.id && item.size === selectedSize
    );

    let updatedCart;

    if (productInCart) {
      updatedCart = currentCart.map((item) =>
        item.id === product.id && item.size === selectedSize
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...currentCart,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: finalPrice,
          originalPrice: product.price,
          discount: product.discount,
          image: product.image,
          size: selectedSize,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    navigate("/cart");
  };

  return (
    <section className="product-detail">
      <div className="product-detail-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-detail-info">
        <p className="product-brand">{product.brand}</p>

        <h1>{product.name}</h1>

        {hasDiscount ? (
          <>
            <p className="old-price">
              ARS {product.price.toLocaleString("es-AR")}
            </p>

            <h2>
              ARS {finalPrice.toLocaleString("es-AR")}
            </h2>
          </>
        ) : (
          <h2>
            ARS {product.price.toLocaleString("es-AR")}
          </h2>
        )}

        <p className="detail-description">{product.description}</p>

        <div className="sizes">
          <p>Seleccionar talle</p>

          <div>
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                style={{
                  background: selectedSize === size ? "#000" : "#fff",
                  color: selectedSize === size ? "#fff" : "#111",
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button onClick={addToCart} className="detail-button">
          Añadir al carrito
        </button>

        {message && <p style={{ marginBottom: "20px" }}>{message}</p>}

        <Link to="/products" className="back-link">
          Volver a productos
        </Link>
      </div>
    </section>
  );
}

export default ProductDetail;