import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  const labelStyle = {
    display: "block",
    marginBottom: 8,
    fontSize: 12.5,
    fontWeight: 500,
    color: "#1f1f1f",
  };

  const inputStyle = {
    width: "100%",
    height: 38,
    border: "1px solid #ece9e3",
    borderRadius: 8,
    background: "#f7f6f4",
    padding: "0 12px",
    fontSize: 12.5,
    color: "#1a1a1a",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f4f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap')`}
      </style>

      <div
        style={{
          width: "100%",
          maxWidth: 340,
          background: "#fff",
          border: "1px solid #ece9e3",
          borderRadius: 12,
          boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
          padding: "26px 16px 16px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 18,
              fontWeight: 500,
              color: "#1a1a1a",
              textTransform: "lowercase",
            }}
          >
            login
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              fontSize: 14,
              fontWeight: 600,
              color: "#1a1a1a",
            }}
          >
            Iniciar sesión
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={labelStyle}>Correo electrónico</label>
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              height: 38,
              border: "none",
              borderRadius: 8,
              background: "#020221",
              color: "#fff",
              fontSize: 12.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}