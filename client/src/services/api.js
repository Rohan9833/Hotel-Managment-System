import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'https://palhotel3backend.vercel.app/api' });
api.interceptors.request.use((config) => {
  const user = localStorage.getItem('hotelUser');
  if (user) { try { config.headers.Authorization = `Bearer ${JSON.parse(user).token}`; } catch {} }
  return config;
});
export default api;
