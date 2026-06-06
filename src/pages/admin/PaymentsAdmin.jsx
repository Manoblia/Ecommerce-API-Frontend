function PaymentsAdmin() {
  return (
    <div>
      <h1>Pagos</h1>

      <div className="admin-table">
        <div className="admin-table-header">
          <span>Pago</span>
          <span>Método</span>
          <span>Monto</span>
          <span>Estado</span>
        </div>

        <div className="admin-table-row">
          <span>#P-001</span>
          <span>Visa</span>
          <span>ARS 462.000</span>
          <span>Aprobado</span>
        </div>

        <div className="admin-table-row">
          <span>#P-002</span>
          <span>Mastercard</span>
          <span>ARS 390.000</span>
          <span>Aprobado</span>
        </div>

        <div className="admin-table-row">
          <span>#P-003</span>
          <span>Mercado Pago</span>
          <span>ARS 510.000</span>
          <span>Pendiente</span>
        </div>
      </div>
    </div>
  );
}

export default PaymentsAdmin;