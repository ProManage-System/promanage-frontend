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

const CATEGORIAS_INICIALES = [
  { id: 1, nombre: "Electrónica", abreviatura: "EL", color: "#ede9fe", texto: "#6d28d9" },
  { id: 2, nombre: "Ropa", abreviatura: "RO", color: "#dcfce7", texto: "#15803d" },
  { id: 3, nombre: "Alimentos", abreviatura: "AL", color: "#ffedd5", texto: "#c2410c" },
  { id: 4, nombre: "Deportes", abreviatura: "DE", color: "#dbeafe", texto: "#2563eb" },
];

const PROVEEDORES_INICIALES = [
  { id: 1, nombre: "Abastecimientos", abreviatura: "AB", color: "#dbeafe", texto: "#2563eb" },
  { id: 2, nombre: "Distribuidora Global", abreviatura: "DG", color: "#ede9fe", texto: "#7c3aed" },
  { id: 3, nombre: "Mayoreo Central", abreviatura: "MC", color: "#dcfce7", texto: "#15803d" },
  { id: 4, nombre: "Suministros", abreviatura: "SP", color: "#ffedd5", texto: "#c2410c" },
];

const IconTrash = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

const StatCard = ({ label, value }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid #ece9e3",
      borderRadius: 14,
      padding: "14px 18px",
      minHeight: 92,
      boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        fontSize: 11,
        fontWeight: 600,
        color: "#8e8a84",
        marginBottom: 8,
        textTransform: "uppercase",
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: 34,
        fontWeight: 500,
        color: "#1a1a1a",
        lineHeight: 1,
      }}
    >
      {value}
    </div>
  </div>
);

const ListCard = ({ titulo, items, onEliminar }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid #ece9e3",
      borderRadius: 14,
      boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        padding: "14px 18px",
        borderBottom: "1px solid #efede8",
        fontSize: 14,
        fontWeight: 700,
        color: "#1a1a1a",
      }}
    >
      {titulo}
    </div>

    <div style={{ padding: "0 12px" }}>
      {items.length === 0 ? (
        <div
          style={{
            padding: "18px 8px",
            fontSize: 13,
            color: "#8e8a84",
          }}
        >
          No hay elementos disponibles
        </div>
      ) : (
        items.map((item, index) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              padding: "12px 6px",
              borderBottom: index !== items.length - 1 ? "1px solid #f1efea" : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: item.color,
                  color: item.texto,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {item.abreviatura}
              </div>

              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "#222",
                }}
              >
                {item.nombre}
              </div>
            </div>

            <button
              onClick={() => onEliminar(item)}
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                border: "1px solid #f3d0d0",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
              title={`Eliminar ${item.nombre}`}
            >
              <IconTrash />
            </button>
          </div>
        ))
      )}
    </div>
  </div>
);

export default function Catalogo() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState(CATEGORIAS_INICIALES);
  const [proveedores, setProveedores] = useState(PROVEEDORES_INICIALES);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalOnConfirm, setModalOnConfirm] = useState(null);

  const eliminarCategoria = (categoria) => {
    setModalType("confirm");
    setModalTitle("Eliminar categoría");
    setModalMessage(`¿Estás seguro de que quieres eliminar la categoría "${categoria.nombre}"?`);
    setModalOnConfirm(() => () => setCategorias((prev) => prev.filter((item) => item.id !== categoria.id)));
    setModalOpen(true);
  };

  const eliminarProveedor = (proveedor) => {
    setModalType("confirm");
    setModalTitle("Eliminar proveedor");
    setModalMessage(`¿Estás seguro de que quieres eliminar el proveedor "${proveedor.nombre}"?`);
    setModalOnConfirm(() => () => setProveedores((prev) => prev.filter((item) => item.id !== proveedor.id)));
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
          maxWidth: 1180,
          margin: "0 auto",
          padding: "32px 28px 48px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: 16,
            flexWrap: "wrap",
            marginBottom: 26,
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
              Gestión de Catálogo
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Administra categorías y proveedores desde un solo lugar
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/agregar-categoria")}
              style={{
                border: "none",
                borderRadius: 10,
                padding: "10px 16px",
                background: "#020221",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Agregar Categoria
            </button>

            <button
              onClick={() => navigate("/agregar-proveedor")}
              style={{
                border: "1px solid #d9d6cf",
                borderRadius: 10,
                padding: "10px 16px",
                background: "#fff",
                color: "#1f1f1f",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Agregar Proveedor
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 14,
            marginBottom: 18,
          }}
        >
          <StatCard label="Categorías" value={categorias.length} />
          <StatCard label="Proveedores" value={proveedores.length} />
          <StatCard label="Productos Activos" value="348" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
            alignItems: "start",
          }}
        >
          <ListCard
            titulo="Categorías"
            items={categorias}
            onEliminar={eliminarCategoria}
          />

          <ListCard
            titulo="Proveedores"
            items={proveedores}
            onEliminar={eliminarProveedor}
          />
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