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
const PROVEEDORES = [
  "Coca-Cola FEMSA",
  "Bimbo",
  "Sabritas",
  "Nestlé",
];

const PRODUCTOS = [
  "Refresco 600ml",
  "Refresco 2L",
  "Pan integral",
  "Papas clásicas",
  "Galletas",
  "Agua 1L",
];

const IconChevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b0aca6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconHistory = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v5h5" />
    <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
    <path d="M12 7v5l4 2" />
  </svg>
);

export default function Reabastecimiento() {
  const navigate = useNavigate();

  const [proveedor, setProveedor] = useState("");
  const [lote, setLote] = useState("");
  const [producto, setProducto] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [costo, setCosto] = useState("0.00");
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalOnConfirm, setModalOnConfirm] = useState(null);

  const agregarProducto = () => {
    if (!producto || Number(cantidad) <= 0 || Number(costo) <= 0) return;

    const nuevo = {
      producto,
      cantidad: Number(cantidad),
      costo: Number(costo),
      subtotal: Number(cantidad) * Number(costo),
    };

    setItems((prev) => [...prev, nuevo]);
    setProducto("");
    setCantidad("1");
    setCosto("0.00");
  };

  const cancelar = () => {
    setProveedor("");
    setLote("");
    setProducto("");
    setCantidad("1");
    setCosto("0.00");
    setItems([]);
  };

  const totalUnidades = items.reduce((acc, item) => acc + item.cantidad, 0);
  const totalCompra = items.reduce((acc, item) => acc + item.subtotal, 0);

  const inputBox = {
    width: "100%",
    height: 40,
    border: "1px solid #ece9e3",
    borderRadius: 10,
    background: "#f8f7f4",
    padding: "0 12px",
    fontSize: 13,
    color: "#1a1a1a",
    outline: "none",
    boxSizing: "border-box",
  };

  const cardStyle = {
    background: "#fff",
    borderRadius: 14,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    padding: 18,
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
              Reabastecimiento de Inventario
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Registrar entrada de nuevos lotes de productos
            </p>
          </div>

          <button
            onClick={() => navigate("/historial-compras")}
            style={{
              height: 40,
              padding: "0 14px",
              borderRadius: 10,
              border: "1px solid #d9d6cf",
              background: "#fff",
              color: "#1f1f1f",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <IconHistory />
            Ver Historial de Compras
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 18,
            alignItems: "start",
          }}
        >
          <div style={{ display: "grid", gap: 18 }}>
            <div style={cardStyle}>
              <h2
                style={{
                  margin: "0 0 8px",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#1a1a1a",
                }}
              >
                Información de Compra
              </h2>

              <p
                style={{
                  margin: "0 0 18px",
                  fontSize: 13,
                  color: "#8e8a84",
                }}
              >
                Seleccione el proveedor e ingrese el número de lote
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  marginBottom: 14,
                }}
              >
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Proveedor *
                  </label>
                  <div style={{ position: "relative" }}>
                    <select
                      value={proveedor}
                      onChange={(e) => setProveedor(e.target.value)}
                      style={{ ...inputBox, appearance: "none", paddingRight: 34 }}
                    >
                      <option value="">Seleccionar proveedor</option>
                      {PROVEEDORES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <div
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        pointerEvents: "none",
                      }}
                    >
                      <IconChevron />
                    </div>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Número de Lote *
                  </label>
                  <input
                    type="text"
                    value={lote}
                    onChange={(e) => setLote(e.target.value)}
                    placeholder="Ej: LOT-2026-001"
                    style={inputBox}
                  />
                </div>
              </div>

              <button
                onClick={() => navigate("/agregar-proveedor")}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#2563eb",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                + Crear nuevo proveedor
              </button>
            </div>

            <div style={cardStyle}>
              <h2
                style={{
                  margin: "0 0 8px",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#1a1a1a",
                }}
              >
                Agregar Productos
              </h2>

              <p
                style={{
                  margin: "0 0 18px",
                  fontSize: 13,
                  color: "#8e8a84",
                }}
              >
                Busque y agregue productos a la compra
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 0.6fr 0.7fr auto",
                  gap: 12,
                  alignItems: "end",
                }}
              >
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Producto *
                  </label>
                  <div style={{ position: "relative" }}>
                    <select
                      value={producto}
                      onChange={(e) => setProducto(e.target.value)}
                      style={{ ...inputBox, appearance: "none", paddingRight: 34 }}
                    >
                      <option value="">Buscar producto...</option>
                      {PRODUCTOS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <div
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        pointerEvents: "none",
                      }}
                    >
                      <IconChevron />
                    </div>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Cantidad *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    style={inputBox}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Costo Unitario *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={costo}
                    onChange={(e) => setCosto(e.target.value)}
                    style={inputBox}
                  />
                </div>

                <button
                  onClick={agregarProducto}
                  style={{
                    height: 40,
                    border: "none",
                    borderRadius: 10,
                    background: "#020221",
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    padding: "0 18px",
                  }}
                >
                  Agregar
                </button>
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontSize: 12.5,
                  color: Number(costo) <= 0 ? "#dc2626" : "#8e8a84",
                }}
              >
                {Number(costo) <= 0
                  ? "El costo debe ser mayor a 0"
                  : "Seleccione un producto e ingrese cantidad y costo"}
              </div>

              {items.length > 0 && (
                <div style={{ marginTop: 18 }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        {["Producto", "Cantidad", "Costo", "Subtotal"].map((h) => (
                          <th
                            key={h}
                            style={{
                              textAlign: "left",
                              fontSize: 12,
                              color: "#8e8a84",
                              padding: "0 0 10px",
                              borderBottom: "1px solid #ece9e3",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, index) => (
                        <tr key={`${item.producto}-${index}`}>
                          <td style={{ padding: "12px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>
                            {item.producto}
                          </td>
                          <td style={{ padding: "12px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>
                            {item.cantidad}
                          </td>
                          <td style={{ padding: "12px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>
                            ${item.costo.toFixed(2)}
                          </td>
                          <td style={{ padding: "12px 0", fontSize: 13, borderBottom: "1px solid #f1efea", fontWeight: 600 }}>
                            ${item.subtotal.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div style={cardStyle}>
            <h2
              style={{
                margin: "0 0 18px",
                fontSize: 16,
                fontWeight: 700,
                color: "#1a1a1a",
              }}
            >
              Resumen de Compra
            </h2>

            <div style={{ display: "grid", gap: 12, fontSize: 13, color: "#444" }}>
              <div>
                <strong>Proveedor:</strong> {proveedor || "No seleccionado"}
              </div>
              <div>
                <strong>Lote:</strong> {lote || "-"}
              </div>
              <div>
                <strong>Productos:</strong> {items.length}
              </div>
              <div>
                <strong>Unidades totales:</strong> {totalUnidades}
              </div>
              <div>
                <strong>Total:</strong> ${totalCompra.toFixed(2)}
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginTop: 22,
              }}
            >
              <button
                onClick={cancelar}
                style={{
                  height: 40,
                  borderRadius: 10,
                  border: "1px solid #ece9e3",
                  background: "#fff",
                  color: "#666",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>

              <button
                onClick={() => {
                  if (items.length === 0 || !proveedor) {
                    setModalType("error");
                    setModalTitle("Error");
                    setModalMessage("Debe seleccionar un proveedor y agregar al menos un producto.");
                    setModalOpen(true);
                  } else {
                    setModalType("confirm");
                    setModalTitle("Confirmar Entrada de Compra");
                    setModalMessage(`¿Deseas procesar la entrada de compra de ${items.length} producto(s) por un total de $${(items.reduce((acc, item) => acc + item.subtotal, 0)).toFixed(2)}?`);
                    setModalOnConfirm(() => () => {
                      setModalType("success");
                      setModalTitle("Éxito");
                      setModalMessage("La compra ha sido registrada correctamente.");
                      setModalOnConfirm(null);
                      setModalOpen(true);
                      setTimeout(() => {
                        setModalOpen(false);
                        cancelar();
                      }, 1500);
                    });
                    setModalOpen(true);
                  }
                }}
                style={{
                  height: 40,
                  borderRadius: 10,
                  border: "none",
                  background: "#020221",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Procesar Entrada
              </button>
            </div>
          </div>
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