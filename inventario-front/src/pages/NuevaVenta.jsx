import { useMemo, useState, useEffect } from "react";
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

const IconCart = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
    <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.7L21 7H7.1" />
  </svg>
);
const IconHistory = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v5h5" /><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" /><path d="M12 7v5l4 2" />
  </svg>
);
const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a8a29e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const IconX = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8d8a85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function NuevaVenta() {
  const navigate = useNavigate();
  
  const [dbProductos, setDbProductos] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const data = await api.getProductos();
        setDbProductos(data);
      } catch (error) {
        console.error("Error cargando productos:", error);
      }
    };
    cargarProductos();
  }, []);

  const productoActual = dbProductos.find((p) => String(p.id) === productoSeleccionado);

  const total = useMemo(() => {
    return carrito.reduce((acc, item) => acc + parseFloat(item.price_sell || 0) * item.cantidad, 0);
  }, [carrito]);

  const agregarAlCarrito = () => {
    if (!productoActual) return;

    if (productoActual.quantity <= 0) {
      alert("Este producto no tiene stock disponible");
      return;
    }

    const yaExiste = carrito.find((item) => item.id === productoActual.id);

    if (yaExiste) {
      if (yaExiste.cantidad >= productoActual.quantity) {
        alert("No puedes vender más de lo que hay en stock");
        return;
      }
      setCarrito((prev) =>
        prev.map((item) =>
          item.id === productoActual.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito((prev) => [...prev, { ...productoActual, cantidad: 1 }]);
    }

    setProductoSeleccionado("");
  };

  const finalizarVenta = async () => {
    if (carrito.length === 0) return;
    
    setLoading(true);
    try {
      const payload = {
        items: carrito.map(item => ({
          product_id: item.id,
          quantity: item.cantidad
        }))
      };

      await api.apiRequest('/sale', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      alert("¡Venta realizada con éxito!");
      setCarrito([]);
      navigate("/historial-ventas");
    } catch (error) {
      console.error("Error al procesar la venta:", error);
      alert("Hubo un error al registrar la venta");
    } finally {
      setLoading(false);
    }
  };

  const boxStyle = {
    background: "#fff",
    borderRadius: 14,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    border: "1px solid #efede8",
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
        <div style={{ background: "#f3f2ef", padding: "6px 6px 18px", minHeight: 520 }}>
          
          <div style={{ ...boxStyle, borderRadius: 0, borderTopLeftRadius: 12, borderTopRightRadius: 12, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #d8d4cd" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <IconCart />
              <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1a1a1a" }}>Nueva Venta</h1>
            </div>
            <button onClick={() => navigate("/historial-ventas")} style={{ height: 32, padding: "0 12px", borderRadius: 8, border: "1px solid #ece9e3", background: "#fff", display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "#1f1f1f", cursor: "pointer" }}>
              <IconHistory /> Ver Histórico
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "290px 1fr", gap: 16, padding: 16, alignItems: "start" }}>
            
            <div style={{ ...boxStyle, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#2a2a2a", marginBottom: 12 }}>Buscar Producto</div>
              <div style={{ position: "relative", marginBottom: 14 }}>
                <div style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center" }}>
                  <IconSearch />
                </div>
                <select
                  value={productoSeleccionado}
                  onChange={(e) => setProductoSeleccionado(e.target.value)}
                  style={{ width: "100%", height: 38, border: "1px solid #ece9e3", borderRadius: 8, background: "#fff", padding: "0 10px 0 34px", fontSize: 12.5, color: "#1a1a1a", outline: "none", appearance: "none", boxSizing: "border-box" }}
                >
                  <option value="">Selecciona un producto...</option>
                  {dbProductos.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} - ${parseFloat(p.price_sell).toFixed(2)} (Stock: {p.quantity})</option>
                  ))}
                </select>
              </div>
              <button onClick={agregarAlCarrito} style={{ width: "100%", height: 36, border: "none", borderRadius: 8, background: "#020221", color: "#fff", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>
                Agregar al Carrito
              </button>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              <div style={{ ...boxStyle, padding: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#2a2a2a", marginBottom: 12 }}>Carrito de Compra</div>
                <div style={{ minHeight: 110, border: "1px solid #ece9e3", borderRadius: 10, background: "#faf9f7", padding: 12, boxSizing: "border-box" }}>
                  {carrito.length === 0 ? (
                    <div style={{ textAlign: "center", paddingTop: 20 }}>
                      <div style={{ fontSize: 15, color: "#8a8781" }}>El carrito está vacío</div>
                    </div>
                  ) : (
                    <div style={{ width: "100%" }}>
                      {carrito.map((item, index) => (
                        <div key={item.id} style={{ display: "grid", gridTemplateColumns: "1.8fr 0.7fr 0.7fr 32px", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: index !== carrito.length - 1 ? "1px solid #ece9e3" : "none" }}>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "#1f1f1f" }}>{item.name}</div>
                            <div style={{ fontSize: 12, color: "#8b8780" }}>${parseFloat(item.price_sell).toFixed(2)}</div>
                          </div>
                          <div style={{ fontSize: 13, color: "#5f5b55" }}>x{item.cantidad}</div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#1f1f1f" }}>${(parseFloat(item.price_sell) * item.cantidad).toFixed(2)}</div>
                          <button onClick={() => setCarrito(prev => prev.filter(p => p.id !== item.id))} style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid #ece9e3", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <IconX />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ ...boxStyle, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Total de Venta:</div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>${total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <button onClick={() => setCarrito([])} style={{ height: 38, borderRadius: 8, border: "1px solid #ece9e3", background: "#fff", color: "#8b8781", cursor: "pointer" }}>
                    Cancelar
                  </button>
                  <button 
                    onClick={finalizarVenta} 
                    disabled={carrito.length === 0 || loading}
                    style={{ height: 38, borderRadius: 8, border: "none", background: (carrito.length === 0 || loading) ? "#9f9ea7" : "#2563eb", color: "#fff", fontWeight: 700, cursor: "pointer" }}
                  >
                    {loading ? "Procesando..." : "Finalizar Venta"}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}