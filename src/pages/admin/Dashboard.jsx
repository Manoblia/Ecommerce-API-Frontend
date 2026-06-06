import { Link } from "react-router-dom";
import { products } from "../../data/products";

function Dashboard() {
  const totalProducts = products.length;
  const totalOrders = 28;
  const totalClients = 57;
  const totalSales = 1250000;

  return (
    <section className="admin-dashboard">
      <div className="admin-header">
        <div>
          <p className="admin-label">Panel administrativo</p>
          <h1>Dashboard STEP</h1>
          <p className="admin-description">
            Vista general del ecommerce para gestionar productos, pedidos,
            clientes y ventas.
          </p>
        </div>

        <Link to="/" className="admin-back-button">
          Volver a la tienda
        </Link>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <p>Productos</p>
          <h2>{totalProducts}</h2>
          <span>Productos activos</span>
        </div>

        <div className="admin-stat-card">
          <p>Pedidos</p>
          <h2>{totalOrders}</h2>
          <span>Últimos 30 días</span>
        </div>

        <div className="admin-stat-card">
          <p>Clientes</p>
          <h2>{totalClients}</h2>
          <span>Usuarios registrados</span>
        </div>

        <div className="admin-stat-card">
          <p>Ventas</p>
          <h2>ARS {totalSales.toLocaleString("es-AR")}</h2>
          <span>Ventas del mes</span>
        </div>
      </div>

      <h2 className="admin-section-title">Accesos rápidos</h2>

      <div className="admin-actions">
        <Link to="/admin/products" className="admin-action-card">
          <h3>Gestión de Productos</h3>
          <p>Consultar, editar y administrar productos del catálogo.</p>
        </Link>

        <Link to="/admin/products/create" className="admin-action-card">
          <h3>Nuevo Producto</h3>
          <p>Simulación de formulario para cargar nuevos productos.</p>
        </Link>

        <Link to="/admin/orders" className="admin-action-card">
          <h3>Gestión de Pedidos</h3>
          <p>Visualizar órdenes, estados de compra y preparación.</p>
        </Link>

        <Link to="/admin/clients" className="admin-action-card">
          <h3>Clientes</h3>
          <p>Consultar usuarios registrados y actividad de compra.</p>
        </Link>
      </div>

      <h2 className="admin-section-title">Últimos pedidos</h2>

      <div className="admin-table">
        <div className="admin-table-header">
          <span>Pedido</span>
          <span>Cliente</span>
          <span>Total</span>
          <span>Estado</span>
        </div>

        <div className="admin-table-row">
          <span>#STEP-1024</span>
          <span>Martín Noblia</span>
          <span>ARS 462.000</span>
          <strong>Pagado</strong>
        </div>

        <div className="admin-table-row">
          <span>#STEP-1025</span>
          <span>Santiago Gil</span>
          <span>ARS 390.000</span>
          <strong>Pendiente</strong>
        </div>

        <div className="admin-table-row">
          <span>#STEP-1026</span>
          <span>Adrián Boado</span>
          <span>ARS 510.000</span>
          <strong>En preparación</strong>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;