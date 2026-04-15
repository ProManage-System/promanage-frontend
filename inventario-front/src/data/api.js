const BASE_URL = 'http://localhost:3000/promanage/api';

export const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error en la petición API:', error);
    throw error;
  }
};

export const api = {

    apiRequest: async (endpoint, options = {}) => {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: { 'Content-Type': 'application/json', ...options.headers },
        ...options,
      });
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Error API:', error);
      throw error;
    }
  },

  getCompras: () => api.apiRequest('/purchase/'),
  getCompraById: (id) => api.apiRequest(`/purchase/${id}`),

  procesarCompra: (data) => 
    api.apiRequest('/purchase', { 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),

  crearProducto: (data) => 
    api.apiRequest('/product/', { 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),
    getProductos: () => api.apiRequest('/product/'),

  getVentas: () => api.apiRequest('/sale'),
  getVentaById: (id) => api.apiRequest(`/sale/${id}`),

  getProveedores: () => apiRequest('/supplier'),
  getCategorias: () => apiRequest('/category'),

  crearProveedor: (data) => apiRequest('/supplier', { method: 'POST', body: JSON.stringify(data) }),
  crearCategoria: (data) => apiRequest('/category', { method: 'POST', body: JSON.stringify(data) }),

  getDashboardStats: () => api.apiRequest('/dashboard/stats'),
  getDashboardLowStock: () => api.apiRequest('/dashboard/low-stock-report'),
  
  getTotalProductos : () => api.apiRequest('/dashboard/count'),
  apiRequest 
};