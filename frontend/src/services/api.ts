import axios from 'axios';

// Create axios instance with base URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth services
export const authService = {
  register: async (userData: { username: string; email: string; password: string }) => {
    const response = await api.post('/auth/register', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  login: async (userData: { email: string; password: string }) => {
    const response = await api.post('/auth/login', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getProfile: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Meme services
export const memeService = {
  getAllMemes: async () => {
    const response = await api.get('/memes');
    return response.data;
  },

  getMemeById: async (id: string) => {
    const response = await api.get(`/memes/${id}`);
    return response.data;
  },

  createMeme: async (memeData: { imageUrl: string; caption: string }) => {
    const response = await api.post('/memes', memeData);
    return response.data;
  },

  voteMeme: async (id: string, voteType: 'up' | 'down') => {
    const response = await api.put(`/memes/${id}/vote`, { voteType });
    return response.data;
  },

  deleteMeme: async (id: string) => {
    const response = await api.delete(`/memes/${id}`);
    return response.data;
  },

  getLeaderboard: async (limit = 5) => {
    const response = await api.get(`/memes/leaderboard?limit=${limit}`);
    return response.data;
  },
};

// User services
export const userService = {
  getUserProfile: async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  getUserMemes: async (id: string) => {
    const response = await api.get(`/users/${id}/memes`);
    return response.data;
  },
};

export default api;