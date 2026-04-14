import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import GestionProductos from "../pages/GestionProductos";
import NuevaVenta from "../pages/NuevaVenta";
import HistorialVentas from "../pages/HistorialVentas";
import Reabastecimiento from "../pages/Reabastecimiento";
import AgregarProducto from "../pages/AgregarProducto";
import AgregarCategoria from "../pages/AgregarCategoria";
import AgregarProveedor from "../pages/AgregarProveedor";
import HistorialCompras from "../pages/HistorialCompras";
import Catalogo from "../pages/Catalogo";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/productos" element={<GestionProductos />} />
        <Route path="/nueva-venta" element={<NuevaVenta />} />
        <Route path="/historial-ventas" element={<HistorialVentas />} />
        <Route path="/reabastecimiento" element={<Reabastecimiento />} />
        <Route path="/agregar-producto" element={<AgregarProducto />} />
        <Route path="/agregar-categoria" element={<AgregarCategoria />} />
        <Route path="/agregar-proveedor" element={<AgregarProveedor />} />
        <Route path="/historial-compras" element={<HistorialCompras />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/catalogo" element={<Catalogo />} />
      </Routes>
    </BrowserRouter>
  );
}