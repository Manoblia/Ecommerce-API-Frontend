import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Debés completar todos los campos.");
      return;
    }

    setError("");

    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div style={{ maxWidth: "400px" }}>
      <h1>Iniciar Sesión</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginTop: "20px" }}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
            }}
          />
        </div>

        <div style={{ marginTop: "20px" }}>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
            }}
          />
        </div>

        {error && (
          <p
            style={{
              color: "#d60000",
              marginTop: "12px",
              fontSize: "14px",
            }}
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Ingresar
        </button>

        <p style={{ marginTop: "20px", textAlign: "center" }}>
          ¿No tenés cuenta?{" "}
          <Link
            to="/register"
            style={{
              textDecoration: "underline",
              fontWeight: "bold",
            }}
          >
            Registrate aquí
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;