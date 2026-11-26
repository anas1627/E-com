// API Service Client
const API_BASE_URL = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('nexstore_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const config = {
    ...options,
    headers
  };

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  register: (userData) => request('/auth/register', { method: 'POST', body: userData }),
  getMe: () => request('/auth/me'),
  updateProfile: (profileData) => request('/auth/profile', { method: 'PUT', body: profileData }),
  changePassword: (passwords) => request('/auth/change-password', { method: 'PUT', body: passwords }),

  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        query.append(key, val);
      }
    });
    const qs = query.toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getProductById: (id) => request(`/products/${id}`),
  createProduct: (productData) => request('/products', { method: 'POST', body: productData }),
  updateProduct: (id, productData) => request(`/products/${id}`, { method: 'PUT', body: productData }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  // Reviews
  getProductReviews: (productId) => request(`/products/${productId}/reviews`),
  addReview: (productId, reviewData) => request(`/products/${productId}/reviews`, { method: 'POST', body: reviewData }),

  // Categories & Brands
  getCategories: () => request('/categories'),
  createCategory: (data) => request('/categories', { method: 'POST', body: data }),
  deleteCategory: (id) => request(`/categories/${id}`, { method: 'DELETE' }),
  getBrands: () => request('/brands'),
  createBrand: (data) => request('/brands', { method: 'POST', body: data }),
  deleteBrand: (id) => request(`/brands/${id}`, { method: 'DELETE' }),

  // Orders
  createOrder: (orderData) => request('/orders', { method: 'POST', body: orderData }),
  getMyOrders: () => request('/orders/my-orders'),
  trackOrder: (identifier) => request(`/orders/track/${identifier}`),
  cancelOrder: (id) => request(`/orders/${id}/cancel`, { method: 'POST' }),

  // Coupons
  validateCoupon: (code, subtotal) => request('/coupons/validate', { method: 'POST', body: { code, subtotal } }),
  getCoupons: () => request('/coupons'),
  createCoupon: (data) => request('/coupons', { method: 'POST', body: data }),
  deleteCoupon: (id) => request(`/coupons/${id}`, { method: 'DELETE' }),

  // Admin
  getAdminStats: () => request('/admin/stats'),
  getAdminOrders: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/admin/orders${query ? `?${query}` : ''}`);
  },
  updateOrderStatus: (id, updateData) => request(`/admin/orders/${id}/status`, { method: 'PUT', body: updateData }),
  getAdminCustomers: () => request('/admin/customers'),
  getAdminPayments: () => request('/admin/payments'),
  deletePayment: (id) => request(`/admin/payments/${id}`, { method: 'DELETE' })
};

export default api;
