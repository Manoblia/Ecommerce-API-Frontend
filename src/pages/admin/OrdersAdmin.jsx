function OrdersAdmin() {
  return (
    <div>
      <h1>Gestión de Pedidos</h1>

      <div className="admin-table">
        <div className="admin-table-header">
          <span>Pedido</span>
          <span>Cliente</span>
          <span>Total</span>
          <span>Estado</span>
        </div>

        <div className="admin-table-row">
          <span>#1024</span>
          <span>Martín Noblia</span>
          <span>ARS 462.000</span>
          <span>Pagado</span>
        </div>

        <div className="admin-table-row">
          <span>#1025</span>
          <span>Santiago Gil</span>
          <span>ARS 390.000</span>
          <span>Pendiente</span>
        </div>

        <div className="admin-table-row">
          <span>#1026</span>
          <span>Adrián Boado</span>
          <span>ARS 510.000</span>
          <span>En preparación</span>
        </div>
      </div>
    </div>
  );
}

export default OrdersAdmin;