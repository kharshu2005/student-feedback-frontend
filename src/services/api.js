import axios from 'axios';

// Base API URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';


// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Student APIs
export const studentAPI = {
  register: (data) => api.post('/students/register', data),
  login: (data) => api.post('/students/login', data),
  getProfile: () => api.get('/students/profile')
};

// Feedback APIs
export const feedbackAPI = {
  submit: (data) => api.post('/feedback/submit', data),
  getMyFeedback: () => api.get('/feedback/my-feedback')
};

// Admin APIs
export const adminAPI = {
  login: (data) => api.post('/admin/login', data),
  getAllStudents: () => api.get('/admin/students'),
  getAllFeedback: () => api.get('/admin/feedback'),
  createAdmin: (data) => api.post('/admin/create', data) // ← ADDED THIS LINE
};

export default api;
