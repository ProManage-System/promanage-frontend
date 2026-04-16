import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/ui/Modal";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];
export default function AgregarProveedor() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tocadoNombre, setTocadoNombre] = useState(false);
  const [tocadoTelefono, setTocadoTelefono] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalOnConfirm, setModalOnConfirm] = useState(null);

  const errorNombre = tocadoNombre && !nombre.trim();
  const errorTelefono = tocadoTelefono && !telefono.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    setTocadoNombre(true);
    setTocadoTelefono(true);

    if (!nombre.trim() || !telefono.trim()) return;

    setModalType("success");
    setModalTitle("Proveedor Guardado");
    setModalMessage(`El proveedor "${nombre}" ha sido agregado correctamente.`);
    setModalOnConfirm(() => () => {
      setModalOpen(false);
      setNombre("");
      setTelefono("");
      setTocadoNombre(false);
      setTocadoTelefono(false);
      navigate("/reabastecimiento");
    });
    setModalOpen(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f4f0",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap')`}</style>

      <div
        style={{
          width: "100%",
          background: "#2563eb",
          color: "#fff",
          padding: "10px 24px",
          display: "flex",
          justifyContent: "center",
          gap: 32,
          fontSize: 15,
          fontWeight: 500,
          boxSizing: "border-box",
        }}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
              padding: 0,
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "36px 28px 48px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: 16,
            marginBottom: 28,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 700,
                color: "#1a1a1a",
              }}
            >
              Agregar Proveedor
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Registra un nuevo proveedor para tus productos
            </p>
          </div>
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            padding: 24,
          }}
        >

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 18 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#1a1a1a",
                }}
              >
                Nombre del Proveedor *
              </label>

              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                onBlur={() => setTocadoNombre(true)}
                placeholder="Ej: Bebidas"
                style={{
                  width: "100%",
                  height: 42,
                  border: `1px solid ${errorNombre ? "#ef4444" : "#ece9e3"}`,
                  borderRadius: 10,
                  background: "#f8f7f4",
                  padding: "0 12px",
                  fontSize: 13,
                  color: "#1a1a1a",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />

              <div
                style={{
                  marginTop: 8,
                  fontSize: 12.5,
                  color: errorNombre ? "#ef4444" : "#9c988f",
                  minHeight: 18,
                }}
              >
                {errorNombre ? "Completa este campo" : ""}
              </div>
            </div>

            <div style={{ marginBottom: 22 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#1a1a1a",
                }}
              >
                Telefono *
              </label>

              <input
                type="text"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                onBlur={() => setTocadoTelefono(true)}
                placeholder="Ej: 9611162645"
                style={{
                  width: "100%",
                  height: 42,
                  border: `1px solid ${errorTelefono ? "#ef4444" : "#ece9e3"}`,
                  borderRadius: 10,
                  background: "#f8f7f4",
                  padding: "0 12px",
                  fontSize: 13,
                  color: "#1a1a1a",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />

              <div
                style={{
                  marginTop: 8,
                  fontSize: 12.5,
                  color: errorTelefono ? "#ef4444" : "#9c988f",
                  minHeight: 18,
                }}
              >
                {errorTelefono ? "Completa este campo" : ""}
              </div>
            </div>

            <button
              type="submit"
              style={{
                height: 40,
                border: "none",
                borderRadius: 10,
                background: "#2563eb",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                padding: "0 18px",
              }}
            >
              Guardar Proveedor
            </button>
          </form>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
        title={modalTitle}
        message={modalMessage}
        onConfirm={modalOnConfirm}
      />
    </div>
  );
}