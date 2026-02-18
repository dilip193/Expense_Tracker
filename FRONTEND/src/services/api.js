import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Auto-logout on 401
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

export const authAPI = {
  sendLoginOTP:   (email)       => api.post('/auth/login/send-otp',  { email }),
  verifyLoginOTP: (email, otp)  => api.post('/auth/login/verify-otp', { email, otp }),
  sendSignupOTP:  (email)       => api.post('/auth/signup/send-otp', { email }),
  completeSignup: (data)        => api.post('/auth/signup/complete',  data),
  getProfile:     ()            => api.get('/auth/profile'),
};

export const expenseAPI = {
  addExpense:    (data)         => api.post('/expenses', data),
  getExpenses:   (params)       => api.get('/expenses', { params }),
  getExpense:    (id)           => api.get(`/expenses/${id}`),
  updateExpense: (id, data)     => api.put(`/expenses/${id}`, data),
  deleteExpense: (id)           => api.delete(`/expenses/${id}`),
  getStatistics: (params)       => api.get('/expenses/statistics', { params }),
};

export default api;