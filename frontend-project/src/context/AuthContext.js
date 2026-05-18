// ============================================================
// FILE: src/context/AuthContext.js
// PURPOSE: Global authentication state management using React Context
// Makes user login status available to all components without
// passing props down through every level (prop drilling)
// ============================================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

// Create the context object
const AuthContext = createContext(null);

/**
 * AuthProvider - Wraps the entire app and provides auth state
 * Any component inside can access user state and auth functions
 */
export const AuthProvider = ({ children }) => {
  // State to track current logged-in user
  const [user, setUser] = useState(null);
  // Loading state while checking existing session
  const [loading, setLoading] = useState(true);

  // On app startup, check if user already has a valid session
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await authAPI.checkSession();
        if (response.data.loggedIn) {
          setUser(response.data.user); // Restore user from session
        }
      } catch (error) {
        // Session check failed - user needs to log in
        console.log('No active session found');
      } finally {
        setLoading(false); // Done checking
      }
    };
    checkAuth();
  }, []);

  /**
   * login - Authenticates user and stores in state
   */
  const login = async (username, password) => {
    const response = await authAPI.login({ username, password });
    if (response.data.success) {
      setUser(response.data.user); // Store user in context
    }
    return response.data;
  };

  /**
   * logout - Clears user session
   */
  const logout = async () => {
    try {
      await authAPI.logout();
    } finally {
      setUser(null); // Clear user from state regardless of server response
    }
  };

  // Provide auth state and functions to all child components
  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * useAuth - Custom hook for easy access to auth context
 * Usage: const { user, login, logout } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
};

export default AuthContext;
