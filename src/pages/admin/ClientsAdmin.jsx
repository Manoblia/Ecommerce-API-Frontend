function ClientsAdmin() {
  return (
    <div>
      <h1>Clientes</h1>

      <div className="admin-table">
        <div className="admin-table-header">
          <span>ID</span>
          <span>Nombre</span>
          <span>Email</span>
          <span>Compras</span>
        </div>

        <div className="admin-table-row">
          <span>1</span>
          <span>Martín Noblia</span>
          <span>martin@gmail.com</span>
          <span>12</span>
        </div>

        <div className="admin-table-row">
          <span>2</span>
          <span>Santiago Gil</span>
          <span>santiago@gmail.com</span>
          <span>8</span>
        </div>

        <div className="admin-table-row">
          <span>3</span>
          <span>Adrián Boado</span>
          <span>adrian@gmail.com</span>
          <span>6</span>
        </div>
      </div>
    </div>
  );
}

export default ClientsAdmin;