// utils/api.js - Axios instance with base URL config

import axios from 'axios';

// Create an axios instance
const api = axios.create({
  baseURL: '/api', // This works because Vite proxies /api to http://localhost:5000
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach token from localStorage to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
