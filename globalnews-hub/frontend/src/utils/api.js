import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

// Attach JWT token if present
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const newsAPI = {
  fetch: (params) => api.get('/api/news', { params }),
};

export const shareAPI = {
  track: (articleUrl, platform) => api.post('/api/share', { articleUrl, platform }),
  getCount: (articleId) => api.get(`/api/share/${articleId}`),
};

export const userAPI = {
  register: (data) => api.post('/api/users/register', data),
  login: (data) => api.post('/api/users/login', data),
  getProfile: () => api.get('/api/users/profile'),
  getBookmarks: () => api.get('/api/users/bookmarks'),
  addBookmark: (data) => api.post('/api/users/bookmarks', data),
  removeBookmark: (id) => api.delete(`/api/users/bookmarks/${id}`),
};

export default api;
