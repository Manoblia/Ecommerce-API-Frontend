import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";

function Cart() {
  const [quantity, setQuantity] = useState(1);
  const [removed, setRemoved] = useState(false);

  const product = products[0];

  if (removed) {
    return (
      <section className="cart-page">
        <h1>Tu Bolsa</h1>

        <div
          style={{
            background: "#fff",
            padding: "40px",
            border: "1px solid #ddd",
          }}
        >
          <h2>Tu carrito está vacío</h2>
        </div>
      </section>
    );
  }

  const increment = () => {
    setQuantity(quantity + 1);
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const subtotal = product.price * quantity;
  const shipping = 12000;
  const total = subtotal + shipping;

  return (
    <section className="cart-page">
      <h1>Tu Bolsa</h1>

      <div className="cart-layout">
        <div className="cart-item">
          <img src={product.image} alt={product.name} />

          <div className="cart-item-info">
            <p className="product-brand">
              {product.brand}
            </p>

            <h2>{product.name}</h2>

            <p>Talle: AR 42</p>
            <p>Color: Blanco</p>

            <div className="cart-quantity">
              <button onClick={decrement}>-</button>

              <span>{quantity}</span>

              <button onClick={increment}>+</button>
            </div>
          </div>

          <strong>
            ARS {subtotal.toLocaleString("es-AR")}
          </strong>
        </div>

        <aside className="cart-summary">
          <h2>Resumen</h2>

          <div>
            <span>Subtotal</span>
            <strong>
              ARS {subtotal.toLocaleString("es-AR")}
            </strong>
          </div>

          <div>
            <span>Envío</span>
            <strong>
              ARS {shipping.toLocaleString("es-AR")}
            </strong>
          </div>

          <hr />

          <div>
            <span>Total</span>
            <strong>
              ARS {total.toLocaleString("es-AR")}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="detail-button"
          >
            Finalizar compra
          </Link>

          <button
            onClick={() => setRemoved(true)}
            style={{
              width: "100%",
              padding: "18px",
              border: "1px solid #111",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Vaciar carrito
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Cart;