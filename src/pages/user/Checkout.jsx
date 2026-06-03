import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Tarjeta");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/order-success");
  };

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-form">
        <input
          type="text"
          placeholder="Nombre completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Dirección de envío"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option>Tarjeta</option>
          <option>Mercado Pago</option>
          <option>Transferencia</option>
        </select>

        <button type="submit">Confirmar compra</button>
      </form>
    </section>
  );
}

export default Checkout;