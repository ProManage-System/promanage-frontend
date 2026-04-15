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

export default function HistorialVentas() {
  const navigate = useNavigate();

  // Estados
  const [ventas, setVentas] = useState([]);
  const [ventaSeleccionada, setVentaSeleccionada] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  // Cargar lista de ventas (GET /sale)
  useEffect(() => {
    const obtenerVentas = async () => {
      try {
        const data = await api.getVentas();
        setVentas(data);
      } catch (error) {
        console.error("Error al cargar ventas:", error);
      } finally {
        setLoading(false);
      }
    };
    obtenerVentas();
  }, []);

  // Filtrar por ID de venta
  const ventasFiltradas = ventas.filter((v) =>
    v.id.toString().includes(busqueda.toLowerCase())
  );

  // Cargar detalle de una venta específica (GET /sale/:id)
  const manejarVerDetalle = async (id) => {
    try {
      const detalleCompleto = await api.getVentaById(id);
      setVentaSeleccionada(detalleCompleto);
    } catch (error) {
      console.error("Error al obtener el detalle:", error);
      alert("No se pudo cargar el detalle de la venta");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f4f0", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap')`}</style>

      {/* Navbar */}
      <div style={{ width: "100%", background: "#2563eb", color: "#fff", padding: "10px 24px", display: "flex", justifyContent: "center", gap: 32, fontSize: 15, fontWeight: 500, boxSizing: "border-box" }}>
        {NAV_ITEMS.map((item) => (
          <button key={item.path} onClick={() => navigate(item.path)} style={{ background: "transparent", border: "none", color: "#fff", fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0 }}>
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 28px 48px", boxSizing: "border-box" }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#1a1a1a" }}>
          HISTORIAL DE VENTAS
        </h1>

        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 18, alignItems: "start" }}>
          
          {/* TABLA DE VENTAS */}
          <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", padding: 20 }}>
            <div style={{ marginBottom: 18 }}>
              <input
                type="text"
                placeholder="Buscar por ID de venta..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{ width: "100%", height: 40, border: "1px solid #ece9e3", borderRadius: 10, background: "#f8f7f4", padding: "0 12px", fontSize: 13, color: "#1a1a1a", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["ID", "FECHA", "TOTAL", "ACCIÓN"].map((h) => (
                    <th key={h} style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b6761", padding: "0 0 12px", borderBottom: "1px solid #ece9e3" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="4" style={{ padding: "40px", textAlign: "center", color: "#8e8a84" }}>Cargando ventas...</td></tr>
                ) : ventasFiltradas.length === 0 ? (
                    <tr><td colSpan="4" style={{ padding: "40px", textAlign: "center", color: "#8e8a84" }}>No se encontraron ventas.</td></tr>
                ) : (
                  ventasFiltradas.map((venta) => (
                    <tr key={venta.id}>
                      <td style={{ padding: "14px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>#{venta.id}</td>
                      <td style={{ padding: "14px 0", fontSize: 13, borderBottom: "1px solid #f1efea" }}>
                        {new Date(venta.date).toLocaleDateString()} {new Date(venta.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td style={{ padding: "14px 0", fontSize: 13, fontWeight: 600, borderBottom: "1px solid #f1efea" }}>
                        ${parseFloat(venta.total || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                      </td>
                      <td style={{ padding: "14px 0", borderBottom: "1px solid #f1efea" }}>
                        <button
                          onClick={() => manejarVerDetalle(venta.id)}
                          style={{ border: "none", borderRadius: 8, padding: "8px 14px", background: "#2563eb", color: "#fff", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}
                        >
                          DETALLE
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PANEL DE DETALLE DE VENTA */}
          <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", padding: 22, position: "sticky", top: 20 }}>
            {!ventaSeleccionada ? (
              <div style={{ textAlign: "center", color: "#8e8a84", padding: "40px 0", fontSize: 14 }}>
                Selecciona una venta de la lista para ver el desglose de productos.
              </div>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1a1a1a" }}>
                    TICKET #{ventaSeleccionada.id}
                  </h2>
                  <button
                    onClick={() => setVentaSeleccionada(null)}
                    style={{ border: "1px solid #d9d6cf", borderRadius: 8, padding: "6px 12px", background: "#fff", color: "#1f1f1f", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                  >
                    Cerrar
                  </button>
                </div>

                <div style={{ display: "grid", gap: 10, fontSize: 13, color: "#333", paddingBottom: 15, borderBottom: "1px solid #f1efea" }}>
                  <div><strong>Fecha de venta:</strong> {new Date(ventaSeleccionada.date).toLocaleString()}</div>
                  <div style={{ fontSize: 16, color: "#2563eb", marginTop: 5 }}>
                    <strong>Monto Total:</strong> ${parseFloat(ventaSeleccionada.total).toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", marginBottom: 12 }}>
                    PRODUCTOS VENDIDOS
                  </div>

                  <div style={{ display: "grid", gap: 8 }}>
                    {ventaSeleccionada.items?.map((item) => (
                      <div key={item.id} style={{ padding: "12px", background: "#f8f7f4", borderRadius: "10px", border: "1px solid #f1efea" }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "#1a1a1a" }}>
                          {item.product_name}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#666", marginTop: "4px", fontSize: 12 }}>
                          <span>Cant: {item.quantity} x ${parseFloat(item.price_at_sale).toFixed(2)}</span>
                          <span style={{ fontWeight: 600, color: "#1a1a1a" }}>
                            ${parseFloat(item.subtotal).toFixed(2)}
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