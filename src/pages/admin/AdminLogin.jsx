import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user === "admin" && password === "admin123") {
      localStorage.setItem("adminLogged", "true");
      navigate("/admin");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <section className="admin-login-page">
      <div className="admin-login-card">
        <h1>STEP Admin</h1>

        <p>
          Ingrese sus credenciales para acceder a la administración de STEP.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Usuario"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <span className="admin-login-error">
              {error}
            </span>
          )}

          <button type="submit">
            Ingresar
          </button>
        </form>
      </div>
    </section>
  );
}

export default AdminLogin;