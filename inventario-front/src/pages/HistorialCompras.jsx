import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../data/api";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Historial de ventas", path: "/historial-ventas" },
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
  
  const [compras, setCompras] = useState([]);
  const [compraSeleccionada, setCompraSeleccionada] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const obtenerCompras = async () => {
      try {
        const data = await api.getCompras();
        setCompras(data);
      } catch (error) {
        console.error("Error al cargar compras:", error);
      } finally {
        setLoading(false);
      }
    };
    obtenerCompras();
  }, []);

  const comprasFiltradas = compras.filter(c => 
    c.supplier_name?.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.lot?.toLowerCase().includes(busqueda.toLowerCase())
  );

const manejarVerDetalle = async (id) => {
  try {
    const detalleCompleto = await api.getCompraById(id);
    
    setCompraSeleccionada(detalleCompleto);
  } catch (error) {
    console.error("Error al obtener el detalle:", error);
    alert("No se pudo cargar el detalle de la compra");
  }
};

  return (
    <div style={{ minHeight: "100vh", background: "#f5f4f0", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap')`}</style>

      <div style={{ width: "100%", background: "#2563eb", color: "#fff", padding: "10px 24px", display: "flex", justifyContent: "center", gap: 32, fontSize: 15, fontWeight: 500, boxSizing: "border-box" }}>
        {NAV_ITEMS.map((item) => (
          <button key={item.path} onClick={() => navigate(item.path)} style={{ background: "transparent", border: "none", color: "#fff", fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0 }}>
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 28px 48px", boxSizing: "border-box" }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#1a1a1a" }}>
          HISTORIAL DE COMPRAS
        </h1>

        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 18, alignItems: "start" }}>
          
          <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", padding: 20 }}>
            <div style={{ marginBottom: 18 }}>
              <input
                type="text"
                placeholder="Buscar por proveedor o lote..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{ width: "100%", height: 40, border: "1px solid #ece9e3", borderRadius: 10, background: "#f8f7f4", padding: "0 12px", fontSize: 13, color: "#1a1a1a", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["ID", "PROVEEDOR", "LOTE", "TOTAL", "FECHA", "ACCIÓN"].map((h) => (
                    <th key={h} style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b6761", padding: "0 0 12px", borderBottom: "1px solid #ece9e3" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" style={{ padding: "40px", textAlign: "center", color: "#8e8a84" }}>Cargando compras...</td></tr>
                ) : comprasFiltradas.map((compra) => (
                  <tr key={compra.id}>
                    <td style={{ padding: "14px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>#{compra.id}</td>
                    <td style={{ padding: "14px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>{compra.supplier_name}</td>
                    <td style={{ padding: "14px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>{compra.lot}</td>
                    <td style={{ padding: "14px 0", fontSize: 13, fontWeight: 600, borderBottom: "1px solid #f1efea" }}>
                      ${parseFloat(compra.total || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 })}                    </td>
                    <td style={{ padding: "14px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>
                      {new Date(compra.date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "14px 0", borderBottom: "1px solid #f1efea" }}>
                      <button
                        onClick={() => manejarVerDetalle(compra.id)}
                        style={{ border: "none", borderRadius: 8, padding: "8px 14px", background: "#2563eb", color: "#fff", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}
                      >
                        VER
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* DETALLE DE LA COMPRA */}
          <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", padding: 22, position: "sticky", top: 20 }}>
            {!compraSeleccionada ? (
              <div style={{ textAlign: "center", color: "#8e8a84", padding: "40px 0", fontSize: 14 }}>
                Selecciona una compra de la lista para ver su desglose detallado.
              </div>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1a1a1a" }}>
                    DETALLE #{compraSeleccionada.id}
                  </h2>
                  <button
                    onClick={() => setCompraSeleccionada(null)}
                    style={{ border: "1px solid #d9d6cf", borderRadius: 8, padding: "6px 12px", background: "#fff", color: "#1f1f1f", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                  >
                    Cerrar
                  </button>
                </div>

                <div style={{ display: "grid", gap: 10, fontSize: 13, color: "#333", paddingBottom: 15, borderBottom: "1px solid #f1efea" }}>
                  <div><strong>Proveedor:</strong> {compraSeleccionada.supplier_name}</div>
                  <div><strong>Lote:</strong> {compraSeleccionada.lot}</div>
                  <div><strong>Fecha:</strong> {new Date(compraSeleccionada.date).toLocaleDateString()}</div>
                  <div style={{ fontSize: 15, color: "#2563eb" }}>
                    <strong>Total General:</strong> ${compraSeleccionada.items?.reduce((acc, item) => acc + (item.quantity * parseFloat(item.cost_price || 0)), 0).toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", marginBottom: 12 }}>
                    PRODUCTOS EN ESTE LOTE
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    {compraSeleccionada.items?.map((item, index) => (
                      <div key={index} style={{ padding: "12px", background: "#f8f7f4", borderRadius: "10px", border: "1px solid #f1efea" }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "#1a1a1a" }}>{item.product_name}</div>
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#666", marginTop: "4px", fontSize: 12 }}>
                          <span>Cant: {item.quantity}</span>
                          <span>Costo: ${parseFloat(item.cost_price).toFixed(2)}</span>
                          <span style={{ fontWeight: 600, color: "#1a1a1a" }}>
                            ${(item.quantity * parseFloat(item.cost_price)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}