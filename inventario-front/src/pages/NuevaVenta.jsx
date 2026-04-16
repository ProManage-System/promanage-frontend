import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/ui/Modal";

const PRODUCTOS = [
  { id: 1, nombre: "Laptop HP", precio: 899.99, stock: 15 },
  { id: 2, nombre: "Mouse Inalámbrico", precio: 25.5, stock: 3 },
  { id: 3, nombre: "Camisa Polo", precio: 35.0, stock: 25 },
  { id: 4, nombre: "Pantalón Jean", precio: 45.99, stock: 18 },
  { id: 5, nombre: "Café Orgánico 500g", precio: 12.99, stock: 5 },
  { id: 6, nombre: "Té Verde", precio: 8.5, stock: 30 },
];

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Gestión de productos", path: "/productos" },
  { label: "Catálogo", path: "/catalogo" },
  { label: "Nueva venta", path: "/nueva-venta" },
  { label: "Reabastecimiento de inventario", path: "/reabastecimiento" },
];
const IconCart = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
    <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.7L21 7H7.1" />
  </svg>
);

const IconHistory = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v5h5" />
    <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
    <path d="M12 7v5l4 2" />
  </svg>
);

const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a8a29e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconX = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8d8a85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function NuevaVenta() {
  const navigate = useNavigate();
  const [productoSeleccionado, setProductoSeleccionado] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalOnConfirm, setModalOnConfirm] = useState(null);

  const productoActual = PRODUCTOS.find((p) => String(p.id) === productoSeleccionado);

  const total = useMemo(() => {
    return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }, [carrito]);

  const agregarAlCarrito = () => {
    if (!productoActual) {
      setModalType("error");
      setModalTitle("Error");
      setModalMessage("Selecciona un producto antes de agregarlo al carrito.");
      setModalOpen(true);
      return;
    }

    if (productoActual.stock === 0) {
      setModalType("warning");
      setModalTitle("Producto sin stock");
      setModalMessage(`El producto "${productoActual.nombre}" no tiene stock disponible.`);
      setModalOpen(true);
      return;
    }

    const yaExiste = carrito.find((item) => item.id === productoActual.id);

    if (yaExiste) {
      if (yaExiste.cantidad >= productoActual.stock) {
        setModalType("warning");
        setModalTitle("Límite de stock alcanzado");
        setModalMessage(`No puedes agregar más unidades de "${productoActual.nombre}". Stock disponible: ${productoActual.stock}.`);
        setModalOpen(true);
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

  const cancelarVenta = () => {
    if (carrito.length === 0) return;
    setModalType("confirm");
    setModalTitle("Cancelar venta");
    setModalMessage("¿Estás seguro de que quieres cancelar la venta? Se perderán todos los productos del carrito.");
    setModalOnConfirm(() => () => {
      setCarrito([]);
      setProductoSeleccionado("");
    });
    setModalOpen(true);
  };

  const finalizarVenta = () => {
    if (carrito.length === 0) return;
    // Simular venta exitosa
    setModalType("success");
    setModalTitle("Venta exitosa");
    setModalMessage("La venta se ha procesado correctamente. Después aquí se conecta al backend.");
    setModalOnConfirm(null);
    setModalOpen(true);
    setCarrito([]);
    setProductoSeleccionado("");
  };

  const boxStyle = {
    background: "#fff",
    borderRadius: 14,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    border: "1px solid #efede8",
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
            background: "#f3f2ef",
            padding: "6px 6px 18px",
            minHeight: 520,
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
              Nueva Venta
            </h1>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: 13,
                color: "#8e8a84",
              }}
            >
              Registrar productos para una nueva venta
            </p>
          </div>
        </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "290px 1fr",
              gap: 16,
              padding: 16,
              alignItems: "start",
            }}
          >
            <div style={{ ...boxStyle, padding: 16 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#2a2a2a",
                  marginBottom: 12,
                }}
              >
                Buscar Producto
              </div>

              <div style={{ position: "relative", marginBottom: 14 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <IconSearch />
                </div>

                <select
                  value={productoSeleccionado}
                  onChange={(e) => setProductoSeleccionado(e.target.value)}
                  style={{
                    width: "100%",
                    height: 38,
                    border: "1px solid #ece9e3",
                    borderRadius: 8,
                    background: "#fff",
                    padding: "0 10px 0 34px",
                    fontSize: 12.5,
                    color: productoSeleccionado ? "#1a1a1a" : "#8f8b85",
                    outline: "none",
                    appearance: "none",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="">Selecciona un producto...</option>
                  {PRODUCTOS.map((producto) => (
                    <option key={producto.id} value={producto.id}>
                      {producto.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={agregarAlCarrito}
                style={{
                  width: "100%",
                  height: 36,
                  border: "none",
                  borderRadius: 8,
                  background: "#020221",
                  color: "#fff",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Agregar al Carrito
              </button>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              <div style={{ ...boxStyle, padding: 16 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#2a2a2a",
                    marginBottom: 12,
                  }}
                >
                  Carrito de Compra
                </div>

                <div
                  style={{
                    minHeight: 110,
                    border: "1px solid #ece9e3",
                    borderRadius: 10,
                    background: "#faf9f7",
                    padding: carrito.length ? 12 : 20,
                    display: "flex",
                    alignItems: carrito.length ? "stretch" : "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                  }}
                >
                  {carrito.length === 0 ? (
                    <div style={{ textAlign: "center" }}>
                      <div
                        style={{
                          fontSize: 16,
                          color: "#8a8781",
                          marginBottom: 8,
                        }}
                      >
                        El carrito está vacío
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#a19d97",
                        }}
                      >
                        Agrega productos para comenzar una venta
                      </div>
                    </div>
                  ) : (
                    <div style={{ width: "100%" }}>
                      {carrito.map((item, index) => (
                        <div
                          key={item.id}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1.8fr 0.7fr 0.7fr 32px",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 0",
                            borderBottom: index !== carrito.length - 1 ? "1px solid #ece9e3" : "none",
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "#1f1f1f" }}>
                              {item.nombre}
                            </div>
                            <div style={{ fontSize: 12, color: "#8b8780" }}>
                              ${item.precio.toFixed(2)}
                            </div>
                          </div>

                          <div style={{ fontSize: 13, color: "#5f5b55" }}>
                            x{item.cantidad}
                          </div>

                          <div style={{ fontSize: 13, fontWeight: 700, color: "#1f1f1f" }}>
                            ${(item.precio * item.cantidad).toFixed(2)}
                          </div>

                          <button
                            onClick={() => {
                              setModalType("confirm");
                              setModalTitle("Quitar producto");
                              setModalMessage(`¿Quieres quitar "${item.nombre}" del carrito?`);
                              setModalOnConfirm(() => () => setCarrito((prev) => prev.filter((p) => p.id !== item.id)));
                              setModalOpen(true);
                            }}
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 8,
                              border: "1px solid #ece9e3",
                              background: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            <IconX />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ ...boxStyle, padding: 16 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#3b3b3b",
                    }}
                  >
                    Total de Venta:
                  </div>

                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#2a2a2a",
                    }}
                  >
                    ${total.toFixed(2)}
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 10,
                  }}
                >
                  <button
                    onClick={cancelarVenta}
                    style={{
                      height: 38,
                      borderRadius: 8,
                      border: "1px solid #ece9e3",
                      background: "#fff",
                      color: "#8b8781",
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <IconX />
                    Cancelar
                  </button>

                  <button
                    onClick={finalizarVenta}
                    disabled={carrito.length === 0}
                    style={{
                      height: 38,
                      borderRadius: 8,
                      border: "none",
                      background: carrito.length === 0 ? "#9f9ea7" : "#6f6f78",
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: carrito.length === 0 ? "not-allowed" : "pointer",
                    }}
                  >
                    Finalizar Venta
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>឵
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
        title={modalTitle}
        message={modalMessage}
        onConfirm={modalOnConfirm}
      />    </div>
  );
}