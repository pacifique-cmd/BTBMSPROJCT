// ============================================================
// FILE: src/App.js
// PURPOSE: Root React component that sets up routing
// Defines all page routes using React Router v6
// Wraps everything in AuthProvider for global auth state
// ============================================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Auth Context Provider
import { AuthProvider } from './context/AuthContext';

// Import Route Guard
import ProtectedRoute from './components/ProtectedRoute';

// Import all page components
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Passengers from './pages/Passengers';
import RoutesPage from './pages/Routes'; // renamed to avoid conflict
import Bookings from './pages/Bookings';
import Reports from './pages/Reports';

/**
 * App - Root component
 * Sets up:
 * - AuthProvider: global authentication state
 * - Router: handles URL navigation
 * - Routes: maps URLs to page components
 * - ProtectedRoute: redirects to login if not authenticated
 */
function App() {
  return (
    // AuthProvider makes user state available everywhere
    <AuthProvider>
      {/* BrowserRouter enables client-side routing */}
      <Router>
        <Routes>

          {/* ── Public Routes (no login required) ── */}
          <Route path="/login" element={<Login />} />

          {/* Redirect root URL to dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* ── Protected Routes (login required) ── */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/passengers"
            element={
              <ProtectedRoute>
                <Passengers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/routes"
            element={
              <ProtectedRoute>
                <RoutesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <Bookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            }
          />

          {/* Catch-all: redirect unknown URLs to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;