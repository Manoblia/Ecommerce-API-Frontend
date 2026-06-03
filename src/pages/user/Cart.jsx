import { useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const increment = (id, size) => {
    const updatedCart = cart.map((item) =>
      item.id === id && item.size === size
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedCart);
  };

  const decrement = (id, size) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  };

  const removeItem = (id, size) => {
    const updatedCart = cart.filter(
      (item) => !(item.id === id && item.size === size)
    );

    updateCart(updatedCart);
  };

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = cart.length > 0 ? 12000 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <section className="cart-page">
        <h1>Tu Bolsa</h1>

        <div className="success-box">
          <p>Tu carrito está vacío.</p>

          <Link to="/products" className="detail-button">
            Ver productos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Tu Bolsa</h1>

      <div className="cart-layout">
        <div>
          {cart.map((item) => (
            <div className="cart-item" key={`${item.id}-${item.size}`}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <p className="product-brand">{item.brand}</p>
                <h2>{item.name}</h2>
                <p>Talle: AR {item.size}</p>

                <div className="cart-quantity">
                  <button onClick={() => decrement(item.id, item.size)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increment(item.id, item.size)}>
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id, item.size)}
                  style={{
                    marginTop: "15px",
                    background: "transparent",
                    border: "none",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Eliminar producto
                </button>
              </div>

              <strong>
                ARS {(item.price * item.quantity).toLocaleString("es-AR")}
              </strong>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Resumen</h2>

          <div>
            <span>Subtotal</span>
            <strong>ARS {subtotal.toLocaleString("es-AR")}</strong>
          </div>

          <div>
            <span>Envío</span>
            <strong>ARS {shipping.toLocaleString("es-AR")}</strong>
          </div>

          <hr />

          <div>
            <span>Total</span>
            <strong>ARS {total.toLocaleString("es-AR")}</strong>
          </div>

          <Link to="/checkout" className="detail-button">
            Finalizar compra
          </Link>

          <button
            onClick={clearCart}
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