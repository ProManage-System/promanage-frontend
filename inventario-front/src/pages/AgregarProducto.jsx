import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];

const PRODUCTOS = [
  { id: 1, nombre: "iPhone 15 Pro", categoria: "Electrónica", precio: 19999.0 },
  { id: 2, nombre: "Audífonos Sony WH-1000XM5", categoria: "Electrónica", precio: 7499.0 },
  { id: 3, nombre: "Camiseta Nike Dri-FIT", categoria: "Ropa", precio: 649.0 },
  { id: 4, nombre: "Jeans Levi's 501", categoria: "Ropa", precio: 1299.0 },
  { id: 5, nombre: "Arroz 1kg", categoria: "Alimentos", precio: 35.0 },
  { id: 6, nombre: "Aceite de Oliva 1L", categoria: "Alimentos", precio: 189.0 },
  { id: 7, nombre: "Leche Entera 1L", categoria: "Alimentos", precio: 26.0 },
  { id: 8, nombre: "Balón de Fútbol Adidas", categoria: "Deportes", precio: 899.0 },
  { id: 9, nombre: "Mancuernas 10kg", categoria: "Deportes", precio: 1150.0 },
  { id: 10, nombre: "Tenis Nike Air Max", categoria: "Deportes", precio: 2499.0 },
];

const CATEGORIAS = ["Todas", "Electrónica", "Ropa", "Alimentos", "Deportes"];

const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a29e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function AgregarProducto() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  const productosFiltrados = useMemo(() => {
    return PRODUCTOS.filter((item) => {
      const coincideCategoria =
        categoria === "Todas" ? true : item.categoria === categoria;

      const texto = busqueda.trim().toLowerCase();
      const coincideBusqueda =
        texto === ""
          ? true
          : item.nombre.toLowerCase().includes(texto) ||
            item.categoria.toLowerCase().includes(texto);

      return coincideCategoria && coincideBusqueda;
    });
  }, [busqueda, categoria]);

  const cardStyle = {
    background: "#fff",
    borderRadius: 14,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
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
              Agregar Producto
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Gestiona tu inventario de productos
            </p>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ padding: "22px 22px 0" }}>
            <div style={{ position: "relative", marginBottom: 16 }}>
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
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar Producto..."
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
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                marginBottom: 20,
              }}
            >
              {CATEGORIAS.map((item) => {
                const activa = categoria === item;
                return (
                  <button
                    key={item}
                    onClick={() => setCategoria(item)}
                    style={{
                      border: "none",
                      borderRadius: 999,
                      padding: "8px 14px",
                      background: activa ? "#2563eb" : "#f1f0ec",
                      color: activa ? "#fff" : "#4b4b4b",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ padding: "0 22px 22px" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  {["Producto", "Categoría", "Precio", "Seleccionar"].map((h) => (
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
                {productosFiltrados.map((item) => (
                  <tr key={item.id}>
                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        color: "#1f1f1f",
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      {item.nombre}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        color: "#666",
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      {item.categoria}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        fontSize: 13,
                        color: "#1f1f1f",
                        borderBottom: "1px solid #f1efea",
                        fontWeight: 600,
                      }}
                    >
                      {"$" + item.precio.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                    </td>

                    <td
                      style={{
                        padding: "14px 0",
                        borderBottom: "1px solid #f1efea",
                      }}
                    >
                      <button
                        onClick={() => console.log(`Agregar: ${item.nombre}`)}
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
                        + Agregar
                      </button>
                    </td>
                  </tr>
                ))}

                {productosFiltrados.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      style={{
                        padding: "22px 0 8px",
                        textAlign: "center",
                        fontSize: 13,
                        color: "#8e8a84",
                      }}
                    >
                      No se encontraron productos
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}