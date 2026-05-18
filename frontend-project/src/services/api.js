// ============================================================
// FILE: src/services/api.js
// PURPOSE: Centralized Axios configuration for backend communication
// All API calls go through this file - makes it easy to change
// the base URL or add headers in one place
// ============================================================

import axios from 'axios';

// Create a configured Axios instance
// This pre-configures every API call with the base URL and credentials
const api = axios.create({
  baseURL: 'http://localhost:5000/api',  // Backend API base URL
  withCredentials: true,                  // Send cookies (needed for sessions)
  headers: {
    'Content-Type': 'application/json'    // Tell backend we're sending JSON
  }
});

// ============================================================
// RESPONSE INTERCEPTOR
// Runs on every response - handles global errors like 401
// ============================================================
api.interceptors.response.use(
  (response) => response,  // Success - pass through
  (error) => {
    // If server returns 401 Unauthorized, redirect to login
    if (error.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================================
// AUTH API CALLS
// ============================================================
export const authAPI = {
  // Send login credentials to backend
  login: (credentials) => api.post('/auth/login', credentials),
  // Logout - destroy server-side session
  logout: () => api.post('/auth/logout'),
  // Check if user is still logged in
  checkSession: () => api.get('/auth/session'),
};

// ============================================================
// PASSENGER API CALLS
// ============================================================
export const passengerAPI = {
  // Get all passengers
  getAll: () => api.get('/passengers'),
  // Add a new passenger (INSERT only per exam spec)
  create: (data) => api.post('/passengers', data),
};

// ============================================================
// ROUTE API CALLS
// ============================================================
export const routeAPI = {
  // Get all bus routes
  getAll: () => api.get('/routes'),
  // Add a new route (INSERT only per exam spec)
  create: (data) => api.post('/routes', data),
};

// ============================================================
// BOOKING API CALLS (Full CRUD per exam spec)
// ============================================================
export const bookingAPI = {
  // Retrieve all bookings
  getAll: () => api.get('/bookings'),
  // Retrieve single booking
  getById: (id) => api.get(`/bookings/${id}`),
  // Create new booking
  create: (data) => api.post('/bookings', data),
  // Update existing booking
  update: (id, data) => api.put(`/bookings/${id}`, data),
  // Delete a booking
  delete: (id) => api.delete(`/bookings/${id}`),
};

// ============================================================
// REPORTS API CALLS
// ============================================================
export const reportAPI = {
  // Monthly passenger booking report
  getMonthly: (month) => api.get(`/reports/monthly${month ? `?month=${month}` : ''}`),
  // Daily revenue report
  getDaily: (date) => api.get(`/reports/daily${date ? `?date=${date}` : ''}`),
};

export default api;
