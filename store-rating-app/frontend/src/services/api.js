import axios from 'axios';

// For Vite, we can use relative URLs since proxy is configured
const API_BASE_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
};

// User API
export const userAPI = {
  getAllUsers: (params) => api.get('/users', { params }),
  createUser: (userData) => api.post('/users', userData),
  updatePassword: (passwordData) => api.put('/users/password', passwordData),
};

// Store API
export const storeAPI = {
  getAllStores: (params) => api.get('/stores', { params }),
  createStore: (storeData) => api.post('/stores', storeData),
  getStoreById: (id) => api.get(`/stores/${id}`),
};

// Rating API
export const ratingAPI = {
  submitRating: (ratingData) => api.post('/ratings', ratingData),
  getUserRatings: () => api.get('/ratings/user'),
  getStoreRatings: (storeId) => api.get(`/ratings/store/${storeId}`),
};

// Dashboard API
export const dashboardAPI = {
  getAdminDashboard: () => api.get('/dashboard/admin'),
  getStoreOwnerDashboard: () => api.get('/dashboard/store-owner'),
  getUserDashboard: () => api.get('/dashboard/user'),
};

export default api;