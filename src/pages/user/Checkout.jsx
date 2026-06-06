import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const [payment, setPayment] = useState("Tarjeta");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/order-success");
  };

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-form">

        <h3>Datos personales</h3>

        <input
          type="text"
          placeholder="Nombre y Apellido"
          required
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          required
        />

        <input
          type="tel"
          placeholder="Teléfono"
          required
        />

        <input
          type="text"
          placeholder="DNI"
          required
        />

        <h3>Datos de envío</h3>

        <input
          type="text"
          placeholder="Dirección"
          required
        />

        <input
          type="text"
          placeholder="Ciudad"
          required
        />

        <input
          type="text"
          placeholder="Provincia"
          required
        />

        <input
          type="text"
          placeholder="Código Postal"
          required
        />

        <h3>Método de pago</h3>

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option>Tarjeta</option>
          <option>Mercado Pago</option>
          <option>Transferencia</option>
        </select>

        {payment === "Tarjeta" && (
          <div className="card-fields">
            <h3>Datos de la tarjeta</h3>

            <input
              type="text"
              placeholder="Número de tarjeta"
              required
            />

            <input
              type="text"
              placeholder="Nombre del titular"
              required
            />

            <div className="card-row">
              <input
                type="text"
                placeholder="Vencimiento MM/AA"
                required
              />

              <input
                type="password"
                placeholder="CVV"
                required
              />
            </div>
          </div>
        )}

        <button type="submit">
          Confirmar compra
        </button>
      </form>
    </section>
  );
}

export default Checkout;