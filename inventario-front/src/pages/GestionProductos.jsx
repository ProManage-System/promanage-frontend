import { useNavigate } from "react-router-dom";

const DATA = [
  { id: 1, producto: "Laptop HP", categoria: "Electrónica", precio: 899.99, stock: 15, estado: "Activo", alerta: false },
  { id: 2, producto: "Mouse Inalámbrico", categoria: "Electrónica", precio: 25.5, stock: 3, estado: "Activo", alerta: true },
  { id: 3, producto: "Camisa Polo", categoria: "Ropa", precio: 35.0, stock: 25, estado: "Activo", alerta: false },
  { id: 4, producto: "Pantalón Jean", categoria: "Ropa", precio: 45.99, stock: 18, estado: "Activo", alerta: false },
  { id: 5, producto: "Café Orgánico 500g", categoria: "Alimentos", precio: 12.99, stock: 5, estado: "Activo", alerta: true },
  { id: 6, producto: "Té Verde", categoria: "Alimentos", precio: 8.5, stock: 30, estado: "Activo", alerta: false },
  { id: 7, producto: "Lámpara LED", categoria: "Hogar", precio: 22.0, stock: 12, estado: "Activo", alerta: false },
  { id: 8, producto: "Cojín Decorativo", categoria: "Hogar", precio: 15.99, stock: 0, estado: "Inactivo", alerta: true },
  { id: 9, producto: "Balón de Fútbol", categoria: "Deportes", precio: 29.99, stock: 2, estado: "Activo", alerta: true },
  { id: 10, producto: "Raqueta de Tenis", categoria: "Deportes", precio: 85.0, stock: 8, estado: "Activo", alerta: false },
  { id: 11, producto: "Teclado Mecánico", categoria: "Electrónica", precio: 120.0, stock: 20, estado: "Activo", alerta: false },
  { id: 12, producto: 'Monitor 24"', categoria: "Electrónica", precio: 189.99, stock: 0, estado: "Descontinuado", alerta: true },
];

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Historial de ventas", path: "/historial-ventas" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];

const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0aca6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconChevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b0aca6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconWarning = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const IconPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconEdit = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#606060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
  </svg>
);

const IconTrash = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

const getRowBg = (item) => (item.alerta ? "#fbf1f1" : "transparent");

const getStockColor = (stock) => {
  if (stock === 0) return "#ef4444";
  if (stock <= 8) return "#d97706";
  return "#22c55e";
};

const getStatusStyle = (estado) => {
  if (estado === "Activo") {
    return { background: "#020617", color: "#ffffff" };
  }

  if (estado === "Inactivo") {
    return { background: "#e5e7eb", color: "#475569" };
  }

  return { background: "#e11d48", color: "#ffffff" };
};

export default function GestionProductos() {
  const navigate = useNavigate();

  const thStyle = {
    padding: "14px 14px",
    fontSize: 12,
    fontWeight: 600,
    color: "#5d5b57",
    textAlign: "left",
    borderBottom: "1px solid #ece9e3",
    whiteSpace: "nowrap",
  };

  const tdStyle = (item) => ({
    padding: "12px 14px",
    fontSize: 13,
    color: "#2b2b2b",
    borderBottom: "1px solid #efede8",
    background: getRowBg(item),
    verticalAlign: "middle",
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
            background: "#f3f2ef",
            padding: "6px 6px 0",
          }}
        >
          <div style={{ padding: "0 12px 18px" }}>
            <h1
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 700,
                color: "#1a1a1a",
              }}
            >
              Gestión de Productos
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Listado e Inventario
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              padding: 18,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.7fr 0.9fr 0.9fr auto",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <IconSearch />
                </div>

                <input
                  type="text"
                  placeholder="Buscar por nombre o ID..."
                  style={{
                    width: "100%",
                    height: 40,
                    border: "1px solid #ece9e3",
                    borderRadius: 10,
                    background: "#f8f7f4",
                    padding: "0 12px 0 36px",
                    fontSize: 13,
                    color: "#1a1a1a",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div
                style={{
                  height: 40,
                  border: "1px solid #ece9e3",
                  borderRadius: 10,
                  background: "#f8f7f4",
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: "#3b3b3b",
                }}
              >
                <span>Todas las categorías</span>
                <IconChevron />
              </div>

              <div
                style={{
                  height: 40,
                  border: "1px solid #ece9e3",
                  borderRadius: 10,
                  background: "#f8f7f4",
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: "#3b3b3b",
                }}
              >
                <span>Todos los estados</span>
                <IconChevron />
              </div>

              <button
                onClick={() => navigate("/agregar-producto")}
                style={{
                  height: 40,
                  padding: "0 16px",
                  border: "none",
                  borderRadius: 10,
                  background: "#020221",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                <IconPlus />
                Nuevo Producto
              </button>
            </div>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              overflow: "hidden",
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
                  {["ID", "Nombre", "Categoría", "Precio", "Stock Actual", "Estado", "Acciones"].map((h) => (
                    <th key={h} style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {DATA.map((item) => (
                  <tr key={item.id}>
                    <td style={tdStyle(item)}>{item.id}</td>

                    <td style={tdStyle(item)}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        {item.alerta && <IconWarning />}
                        <span>{item.producto}</span>
                      </div>
                    </td>

                    <td style={tdStyle(item)}>{item.categoria}</td>

                    <td style={tdStyle(item)}>${item.precio.toFixed(2)}</td>

                    <td
                      style={{
                        ...tdStyle(item),
                        color: getStockColor(item.stock),
                        fontWeight: 600,
                      }}
                    >
                      {item.stock}
                    </td>

                    <td style={tdStyle(item)}>
                      <span
                        style={{
                          ...getStatusStyle(item.estado),
                          padding: "5px 10px",
                          borderRadius: 999,
                          fontSize: 11,
                          fontWeight: 700,
                          display: "inline-block",
                          lineHeight: 1,
                        }}
                      >
                        {item.estado}
                      </span>
                    </td>

                    <td style={tdStyle(item)}>
                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          alignItems: "center",
                        }}
                      >
                        <button
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 8,
                            border: "1px solid #e7e3dd",
                            background: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <IconEdit />
                        </button>

                        <button
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 8,
                            border: "1px solid #f3d0d0",
                            background: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <IconTrash />
                        </button>
                      </div>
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