import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Email: ${email}\nPassword: ${password}`
    );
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
            onChange={(e) =>
              setEmail(e.target.value)
            }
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
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            border: "none",
          }}
        >
          Ingresar
        </button>
      </form>
    </div>
  );
}

export default Login;