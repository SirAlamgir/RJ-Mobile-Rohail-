
import axios from 'axios';

const getBaseUrl = () => {
  // Vercel environment variable
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/$/, '');
  }

  // Production backend URL
  return 'https://backend-sigma-kohl-82.vercel.app/api';
};

const API_BASE_URL = getBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('rj_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Centralized error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (localStorage.getItem('rj_token')) {
        localStorage.removeItem('rj_token');
        localStorage.removeItem('rj_user');
      }
    }

    return Promise.reject(error);
  }
);

export default api;
