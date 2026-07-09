import api from './api';

export const authService = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
};

export const userService = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
};

export const researchService = {
  create: (data) => api.post('/research', data, { timeout: 60000 }),
  getById: (id) => api.get(`/research/${id}`),
  getHistory: () => api.get('/research/history'),
  delete: (id) => api.delete(`/research/${id}`),
};

export const stockService = {
  search: (q) => api.get('/stocks/search', { params: { q } }),
  getQuote: (symbol) => api.get(`/stocks/${symbol}`),
  getChart: (symbol, range) => api.get(`/stocks/${symbol}/chart`, { params: { range } }),
  getMarketOverview: () => api.get('/stocks/market/overview'),
};

export const watchlistService = {
  getAll: () => api.get('/watchlist'),
  add: (data) => api.post('/watchlist', data),
  remove: (id) => api.delete(`/watchlist/${id}`),
  toggleFavorite: (id) => api.patch(`/watchlist/${id}/favorite`),
};

export const historyService = {
  getAll: () => api.get('/history'),
  add: (data) => api.post('/history', data),
  delete: (id) => api.delete(`/history/${id}`),
  clear: () => api.delete('/history'),
  getMostSearched: () => api.get('/history/most-searched'),
};

export const reportService = {
  getAll: () => api.get('/reports'),
  save: (data) => api.post('/reports', data),
  delete: (id) => api.delete(`/reports/${id}`),
  getById: (id) => api.get(`/reports/${id}`),
};

export const preferencesService = {
  get: () => api.get('/preferences'),
  update: (data) => api.put('/preferences', data),
};
