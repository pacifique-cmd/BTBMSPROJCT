// ============================================================
// FILE: src/pages/Login.js
// PURPOSE: Login page component with session-based authentication
// Allows operations staff to log in with username and password
// Default credentials: admin / admin123
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  // Form state for username and password fields
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();        // Get login function from context
  const navigate = useNavigate();     // For redirecting after login

  /**
   * handleSubmit - Processes login form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();  // Prevent page refresh on form submit
    setError('');        // Clear any previous error messages
    setLoading(true);

    try {
      const result = await login(credentials.username, credentials.password);
      if (result.success) {
        navigate('/dashboard'); // Redirect to dashboard on success
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      // Handle network or server errors
      setError(err.response?.data?.message || 'Connection error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    /* ── Full-screen centered login layout ── */
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 flex items-center justify-center p-4">
      
      {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          {/* Bus icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <span className="text-3xl">🚌</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Kigali Express Bus</h1>
          <p className="text-gray-500 text-sm mt-1">Bus Transport Booking Management System</p>
          <div className="mt-2 px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full inline-block">
            Operations Staff Portal
          </div>
        </div>

        {/* Error Message Display */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm flex items-center gap-2">
              <span>⚠️</span> {error}
            </p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Username Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Enter your username"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Logging in...
              </>
            ) : (
              'Login to System'
            )}
          </button>
        </form>

        {/* Default credentials hint for exam demonstration */}
        <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs text-yellow-700 text-center">
            <strong>Default Credentials:</strong> admin / admin123
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4">
          BTBMS v1.0 · Nyarugenge District, Kigali, Rwanda
        </p>
      </div>
    </div>
  );
};

export default Login;
