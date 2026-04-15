import { useState, useEffect } from "react"; // Añadimos useEffect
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

const CATEGORIAS_OPCIONES = [
  { id: 1, nombre: "Electrónica" },
  { id: 2, nombre: "Ropa" },
  { id: 3, nombre: "Alimentos" },
  { id: 4, nombre: "Deportes" },
];

export default function AgregarProducto() {
  const navigate = useNavigate();
  
  // Estado para las categorías que vienen del backend
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price_sell: "",
    category_id: "",
    min_stock: "",
    barcode: "",
  });

  // --- NUEVO: Cargar categorías al montar el componente ---
  useEffect(() => {
    const cargarCategorias = async () => {
      try {
        const data = await api.getCategorias();
        setCategorias(data);
      } catch (err) {
        console.error("No se pudieron cargar las categorías");
      }
    };
    cargarCategorias();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // --- ACTUALIZADO: Manejo del envío a la API ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const payload = {
      ...formData,
      price_sell: parseFloat(formData.price_sell),
      category_id: parseInt(formData.category_id),
      min_stock: parseInt(formData.min_stock),
    };

    try {
      await api.crearProducto(payload);
      alert(`Producto "${payload.name}" registrado con éxito`);
      navigate("/productos"); // Redirigir tras éxito
    } catch (error) {
      alert("Error al guardar el producto. Revisa la consola.");
    } finally {
      setLoading(false);
    }
  };

  const cardStyle = {
    background: "#fff",
    borderRadius: 14,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    padding: "32px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#4b4b4b",
    marginBottom: "8px",
  };

  const inputStyle = {
    width: "100%",
    height: "42px",
    border: "1px solid #ece9e3",
    borderRadius: "10px",
    background: "#f8f7f4",
    padding: "0 12px",
    fontSize: "14px",
    color: "#1a1a1a",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "20px",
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

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "48px 20px" }}>
        <div style={cardStyle}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#1a1a1a" }}>
            Nuevo Producto
          </h1>
          <p style={{ margin: "6px 0 28px", fontSize: 14, color: "#8e8a84" }}>
            Ingresa la información detallada para registrar el producto en el sistema.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Nombre del Producto */}
            <label style={labelStyle}>Nombre del Producto</label>
            <input
              required
              name="name"
              type="text"
              placeholder="Ej. iPhone 15 Pro"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
            />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {/* Precio de Venta */}
              <div>
                <label style={labelStyle}>Precio de Venta ($)</label>
                <input
                  required
                  name="price_sell"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.price_sell}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>

              {/* Stock Mínimo */}
              <div>
                <label style={labelStyle}>Stock Mínimo</label>
                <input
                  required
                  name="min_stock"
                  type="number"
                  placeholder="Ej. 10"
                  value={formData.min_stock}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Categoría */}
            <label style={labelStyle}>Categoría</label>
            <select
              required
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} 
                </option>
              ))}
            </select>

            {/* Código de Barras */}
            <label style={labelStyle}>Código de Barras</label>
            <input
              required
              name="barcode"
              type="text"
              placeholder="Ej. 12673817318"
              value={formData.barcode}
              onChange={handleChange}
              style={inputStyle}
            />

            <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
              <button
                type="button"
                onClick={() => navigate("/productos")}
                style={{
                  flex: 1,
                  height: "45px",
                  border: "1px solid #ece9e3",
                  borderRadius: "10px",
                  background: "#fff",
                  color: "#4b4b4b",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>
              <button
                type="submit"
                style={{
                  flex: 2,
                  height: "45px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#2563eb",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Guardar Producto
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}