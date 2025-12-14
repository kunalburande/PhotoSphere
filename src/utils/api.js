import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 5000, // 5 second timeout
});

// Add a request interceptor to include the auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add a response interceptor to handle errors gracefully
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't log network errors if backend is not available
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      // Backend is not available, return a formatted error
      return Promise.reject({
        ...error,
        response: {
          ...error.response,
          data: { message: 'Backend server is not available' },
        },
      });
    }
    return Promise.reject(error);
  }
);

export default api;