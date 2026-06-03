function Profile() {
  return (
    <section className="profile-page">
      <h1>Mi Cuenta</h1>

      <div className="profile-grid">
        <div className="profile-card">
          <h2>Datos personales</h2>
          <p><strong>Nombre:</strong> Martín Amadeo Noblia</p>
          <p><strong>Email:</strong> manoblia@gmail.com</p>
          <p><strong>Teléfono:</strong> +54 2354413135</p>
        </div>

        <div className="profile-card">
          <h2>Dirección principal</h2>
          <p>Libertad 1335</p>
          <p>CABA, Buenos Aires</p>
          <p>Argentina</p>
        </div>

        <div className="profile-card">
          <h2>Último pedido</h2>
          <p><strong>Pedido:</strong> #STEP-1024</p>
          <p><strong>Estado:</strong> En preparación</p>
          <p><strong>Total:</strong> ARS 462.000</p>
        </div>
      </div>
    </section>
  );
}

export default Profile;