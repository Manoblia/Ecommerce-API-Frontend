import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <section className="success-page">
      <h1>Compra realizada</h1>

      <div className="success-box">
        <p>Tu pedido fue confirmado correctamente.</p>
        <p>Número de pedido: #STEP-1024</p>

        <Link to="/products" className="detail-button">
          Seguir comprando
        </Link>
      </div>
    </section>
  );
}

export default OrderSuccess;