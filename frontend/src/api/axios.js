import axios from 'axios';
export const TOKEN_KEY = 'ssb_token';
export const USER_KEY = 'ssb_user';
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});
api.interceptors.request.use(config => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(response => response, error => {
  const status = error.response?.status;
  const data = error.response?.data;
  let message = data?.message;
  if (!message) {
    if (error.code === 'ECONNABORTED') message = 'The request timed out. Please try again.';else if (!error.response) message = 'Cannot reach the server. Is the backend running?';else message = 'Something went wrong. Please try again.';
  }
  if (status === 401 && localStorage.getItem(TOKEN_KEY)) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new CustomEvent('auth:logout', {
      detail: message
    }));
  }
  const normalized = new Error(message);
  normalized.status = status;
  normalized.fieldErrors = Array.isArray(data?.errors) ? Object.fromEntries(data.errors.map(e => [e.field, e.message])) : {};
  return Promise.reject(normalized);
});
export default api;
