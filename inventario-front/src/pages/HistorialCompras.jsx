import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];
const COMPRAS = [
  {
    id: 1,
    proveedor: "Coca-Cola FEMSA",
    lote: "LOT-001",
    total: 1200.0,
    fecha: "16/03/2026",
    detalle: [
      "Refresco 600ml - 50 unidades",
      "Refresco 2L - 30 unidades",
    ],
  },
  {
    id: 2,
    proveedor: "Bimbo",
    lote: "LOT-002",
    total: 850.0,
    fecha: "10/03/2026",
    detalle: [
      "Pan integral - 40 unidades",
      "Pan blanco - 25 unidades",
    ],
  },
  {
    id: 3,
    proveedor: "Sabritas",
    lote: "LOT-003",
    total: 620.0,
    fecha: "05/03/2026",
    detalle: [
      "Papas clásicas - 35 unidades",
      "Doritos - 20 unidades",
    ],
  },
];

export default function HistorialCompras() {
  const navigate = useNavigate();
  const [compraSeleccionada, setCompraSeleccionada] = useState(COMPRAS[0]);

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
              Historial de Compras
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Revisa las compras realizadas a proveedores
            </p>
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 18,
            alignItems: "start",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              padding: 20,
            }}
          >
            <div
              style={{
                marginBottom: 18,
              }}
            >
              <input
                type="text"
                placeholder="Buscar venta por nombre o ID..."
                style={{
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
                }}
              />
            </div>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  {["ID", "PROVEEDOR", "LOTE", "TOTAL", "FECHAS", "ACCIÓN"].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#6b6761",
                        padding: "0 0 12px",
                        borderBottom: "1px solid #ece9e3",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {COMPRAS.map((compra) => (
                  <tr key={compra.id}>
                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      {compra.id}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      {compra.proveedor}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      {compra.lote}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        fontWeight: 600,
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      ${compra.total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      {compra.fecha}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      <button
                        onClick={() => setCompraSeleccionada(compra)}
                        style={{
                          border: "none",
                          borderRadius: 8,
                          padding: "8px 14px",
                          background: "#2563eb",
                          color: "#fff",
                          fontSize: 12.5,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        VER
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              padding: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#1a1a1a",
                }}
              >
                DETALLE DE COMPRA
              </h2>

              <button
                style={{
                  border: "1px solid #d9d6cf",
                  borderRadius: 8,
                  padding: "8px 14px",
                  background: "#fff",
                  color: "#1f1f1f",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cerrar
              </button>
            </div>

            <div style={{ display: "grid", gap: 12, fontSize: 13, color: "#333" }}>
              <div>
                <strong>Proveedor:</strong> {compraSeleccionada.proveedor}
              </div>
              <div>
                <strong>Lotes:</strong> {compraSeleccionada.lote}
              </div>
              <div>
                <strong>Total:</strong>{" "}
                ${compraSeleccionada.total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
              </div>
              <div>
                <strong>Fecha:</strong> {compraSeleccionada.fecha}
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#1a1a1a",
                  marginBottom: 10,
                }}
              >
                Productos incluidos
              </div>

              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  color: "#444",
                  fontSize: 13,
                  lineHeight: 1.8,
                }}
              >
                {compraSeleccionada.detalle.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}