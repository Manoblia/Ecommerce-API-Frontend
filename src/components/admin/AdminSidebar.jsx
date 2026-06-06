import { NavLink } from "react-router-dom";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div>
        <h2>STEP</h2>
        <p>Panel Admin</p>
      </div>

      <nav className="admin-sidebar-nav">
        <NavLink to="/admin">Dashboard</NavLink>
        <NavLink to="/admin/products">Productos</NavLink>
        <NavLink to="/admin/products/create">Nuevo producto</NavLink>
        <NavLink to="/admin/orders">Pedidos</NavLink>
        <NavLink to="/admin/clients">Clientes</NavLink>
        <NavLink to="/admin/payments">Pagos</NavLink>
        <NavLink to="/admin/settings">Configuración</NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;