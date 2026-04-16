import { useNavigate } from "react-router-dom";

const DATA = [
  { id: 1, producto: "Laptop HP", categoria: "Electrónica", stock: 15, estado: "Lleno" },
  { id: 2, producto: "Mouse Inalámbrico", categoria: "Electrónica", stock: 3, estado: "Bajo" },
  { id: 3, producto: "Camisa Polo", categoria: "Ropa", stock: 25, estado: "Lleno" },
  { id: 4, producto: "Pantalón Jean", categoria: "Ropa", stock: 18, estado: "Lleno" },
];

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];

const IconBox = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const IconAlert = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e05a35" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const IconDollar = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const IconTag = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const Stat = ({ icon, value, label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    {icon}
    <div>
      <div style={{ fontSize: 26, fontWeight: 700, color: "#1a1a1a" }}>{value}</div>
      <div style={{ fontSize: 12.5, color: "#9e9b96" }}>{label}</div>
    </div>
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();

  const th = {
    padding: "10px 16px",
    fontSize: 12,
    fontWeight: 600,
    color: "#9e9b96",
    textTransform: "uppercase",
    textAlign: "left",
    borderBottom: "1px solid #f0eeea",
  };

  const td = (r) => ({
    padding: "12px 16px",
    fontSize: 13.5,
    background: r.estado === "Bajo" ? "#fff8f7" : "transparent",
    borderBottom: "1px solid #f7f6f3",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f4f0",
        fontFamily: "'DM Sans',sans-serif",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&display=swap')`}</style>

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
              Dashboard
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Resumen general de inventario
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 0,
            background: "#fff",
            borderRadius: 14,
            padding: "24px 32px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: 32,
          }}
        >
          <Stat icon={<IconBox />} value="120" label="Productos totales" />
          <Stat icon={<IconAlert />} value="8" label="Stock Bajo" />
          <Stat icon={<IconDollar />} value="$1,200" label="Ventas hoy" />
          <Stat icon={<IconTag />} value="6" label="Categorías" />
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0eeea" }}>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: "#1a1a1a", margin: 0 }}>
              Alerta de inventario
            </h2>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["ID", "Producto", "Categoría", "Stock Actual", "Estado"].map((h) => (
                  <th key={h} style={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.id}>
                  <td style={td(r)}>{r.id}</td>
                  <td style={td(r)}>{r.producto}</td>
                  <td style={td(r)}>{r.categoria}</td>
                  <td
                    style={{
                      ...td(r),
                      color: r.estado === "Bajo" ? "#e05a35" : "#23a05c",
                      fontWeight: 600,
                    }}
                  >
                    {r.stock}
                  </td>
                  <td style={td(r)}>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 600,
                        background: r.estado === "Bajo" ? "#fff0ed" : "#e8f7ef",
                        color: r.estado === "Bajo" ? "#e05a35" : "#23a05c",
                      }}
                    >
                      {r.estado === "Bajo" && "⚠ "}
                      {r.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}