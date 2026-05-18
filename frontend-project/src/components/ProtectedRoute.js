// ============================================================
// FILE: src/components/ProtectedRoute.js
// PURPOSE: Guards routes that require authentication
// Redirects to /login if user is not logged in
// Wraps protected pages with the Layout component
// ============================================================

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';

/**
 * ProtectedRoute - HOC that protects routes from unauthenticated access
 * @param {children} - The page to render if authenticated
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Show loading spinner while checking session
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <svg className="animate-spin w-12 h-12 text-blue-600 mx-auto mb-3" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <p className="text-gray-600">Loading BTBMS...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, redirect to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User is authenticated - render the page inside Layout
  return <Layout>{children}</Layout>;
};

export default ProtectedRoute;
