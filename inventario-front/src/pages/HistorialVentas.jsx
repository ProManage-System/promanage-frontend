import { useNavigate } from "react-router-dom";

const VENTAS = [
  { id: 1, producto: "iPhone 15 Pro", total: 899.99, fecha: "16/03/2026", categoria: "Electrónica", estado: "Completado", alerta: false },
  { id: 2, producto: "Audífonos Sony WH-1000XM5", total: 25.5, fecha: "20/02/2026", categoria: "Electrónica", estado: "Pendiente", alerta: true },
  { id: 3, producto: "Camiseta Nike Dri-FIT", total: 35.0, fecha: "18/02/2026", categoria: "Ropa", estado: "Completado", alerta: false },
  { id: 4, producto: "Jeans Levi's 501", total: 45.99, fecha: "15/02/2026", categoria: "Ropa", estado: "Completado", alerta: false },
  { id: 5, producto: "Arroz 1kg", total: 12.99, fecha: "13/02/2026", categoria: "Alimentos", estado: "Pendiente", alerta: true },
  { id: 6, producto: "Aceite de Oliva 1L", total: 8.5, fecha: "10/02/2026", categoria: "Alimentos", estado: "Completado", alerta: false },
  { id: 7, producto: "Leche Entera 1L", total: 22.0, fecha: "10/02/2026", categoria: "Alimentos", estado: "Completado", alerta: false },
  { id: 8, producto: "Balón de Fútbol Adidas", total: 15.99, fecha: "05/02/2026", categoria: "Deportes", estado: "Pendiente", alerta: true },
  { id: 9, producto: "Mancuernas 10kg", total: 29.99, fecha: "03/02/2026", categoria: "Deportes", estado: "Pendiente", alerta: true },
  { id: 10, producto: "Tenis Nike Air Max", total: 85.0, fecha: "20/01/2026", categoria: "Deportes", estado: "Completado", alerta: false },
  { id: 11, producto: "Mancuernas 10kg", total: 120.0, fecha: "16/01/2026", categoria: "Deportes", estado: "Completado", alerta: false },
  { id: 12, producto: "Tenis Nike Air Max", total: 189.99, fecha: "14/01/2026", categoria: "Deportes", estado: "Pendiente", alerta: true },
];

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Historial de ventas", path: "/historial-ventas" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];
const IconCalendar = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9c988f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const IconChevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b0aca6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const getCategoriaStyle = (categoria) => {
  if (categoria === "Electrónica") {
    return { background: "#dbeafe", color: "#2563eb" };
  }
  if (categoria === "Ropa") {
    return { background: "#fce7f3", color: "#db2777" };
  }
  if (categoria === "Alimentos") {
    return { background: "#d1fae5", color: "#059669" };
  }
  return { background: "#fef3c7", color: "#d97706" };
};

const getEstadoStyle = (estado) => {
  if (estado === "Completado") {
    return { background: "#dcfce7", color: "#15803d" };
  }
  return { background: "#fee2e2", color: "#dc2626" };
};

export default function HistorialVentas() {
  const navigate = useNavigate();

  const thStyle = {
    padding: "0 12px 10px",
    fontSize: 12,
    fontWeight: 600,
    color: "#4b4b4b",
    textAlign: "left",
  };

  const tdStyle = (item) => ({
    padding: "14px 12px",
    fontSize: 13,
    color: "#222",
    borderTop: "1px solid #ece9e3",
    background: item.alerta ? "#fbf1f1" : "transparent",
  });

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
              Historial de Ventas
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Consulta el rendimiento de meses anteriores y tendencias de productos
            </p>
          </div>
        </div>

        <div
          style={{
            background: "#f5f4f0",
            padding: "0 0 18px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "end",
              gap: 18,
              flexWrap: "wrap",
              marginBottom: 18,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2a2a2a", marginBottom: 8 }}>
                Desde:
              </div>
              <div
                style={{
                  height: 38,
                  minWidth: 100,
                  border: "1px solid #ece9e3",
                  borderRadius: 8,
                  background: "#f8f7f4",
                  padding: "0 10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: 13,
                  color: "#7b7770",
                }}
              >
                <span>08/06/2026</span>
                <IconCalendar />
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2a2a2a", marginBottom: 8 }}>
                Hasta:
              </div>
              <div
                style={{
                  height: 38,
                  minWidth: 100,
                  border: "1px solid #ece9e3",
                  borderRadius: 8,
                  background: "#f8f7f4",
                  padding: "0 10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: 13,
                  color: "#7b7770",
                }}
              >
                <span>08/06/2026</span>
                <IconCalendar />
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2a2a2a", marginBottom: 8 }}>
                Categoria
              </div>
              <div
                style={{
                  height: 38,
                  minWidth: 95,
                  border: "1px solid #ece9e3",
                  borderRadius: 8,
                  background: "#f8f7f4",
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: 13,
                  color: "#7b7770",
                }}
              >
                <span>Todas</span>
                <IconChevron />
              </div>
            </div>

            <button
              style={{
                height: 38,
                minWidth: 78,
                border: "none",
                borderRadius: 8,
                background: "#8b8b96",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Filtrar
            </button>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "12px 0 0",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  {["Producto", "ID", "Total", "Fecha", "Categoria", "Estado"].map((h) => (
                    <th key={h} style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {VENTAS.map((item) => (
                  <tr key={item.id}>
                    <td style={tdStyle(item)}>{item.producto}</td>
                    <td style={tdStyle(item)}>{item.id}</td>
                    <td style={tdStyle(item)}>${item.total.toFixed(2)}</td>
                    <td style={tdStyle(item)}>{item.fecha}</td>
                    <td style={tdStyle(item)}>
                      <span
                        style={{
                          ...getCategoriaStyle(item.categoria),
                          padding: "5px 12px",
                          borderRadius: 999,
                          fontSize: 11,
                          fontWeight: 600,
                          display: "inline-block",
                          lineHeight: 1,
                        }}
                      >
                        {item.categoria}
                      </span>
                    </td>
                    <td style={tdStyle(item)}>
                      <span
                        style={{
                          ...getEstadoStyle(item.estado),
                          padding: "5px 12px",
                          borderRadius: 999,
                          fontSize: 11,
                          fontWeight: 600,
                          display: "inline-block",
                          lineHeight: 1,
                        }}
                      >
                        {item.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}