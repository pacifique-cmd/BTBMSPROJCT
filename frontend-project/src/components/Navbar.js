// ============================================================
// FILE: src/components/Navbar.js
// PURPOSE: Top navigation bar with menu items and logout
// Menu includes: Passenger, Route, Booking, Reports, Logout
// (exactly as specified in the exam requirements)
// ============================================================

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();  // Get current URL path for active link highlighting
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false); // Mobile menu toggle

  /**
   * handleLogout - Logs out user and redirects to login page
   */
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Navigation menu items (matches exam specification)
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
    { path: '/passengers', label: 'Passengers', icon: '👤' },
    { path: '/routes', label: 'Routes', icon: '🗺️' },
    { path: '/bookings', label: 'Bookings', icon: '🎫' },
    { path: '/reports', label: 'Reports', icon: '📊' },
  ];

  return (
    <nav className="bg-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚌</span>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Kigali Express Bus</h1>
              <p className="text-blue-300 text-xs">BTBMS</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-150 flex items-center gap-1 ${
                  location.pathname === item.path
                    ? 'bg-blue-600 text-white'          // Active page styling
                    : 'text-blue-100 hover:bg-blue-700 hover:text-white'  // Inactive
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* User Info & Logout Button */}
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <p className="text-white text-sm font-medium">{user?.username}</p>
              <p className="text-blue-300 text-xs">Operations Staff</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-150 flex items-center gap-1"
            >
              <span>🚪</span> Logout
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu (shown when hamburger clicked) */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm font-medium ${
                  location.pathname === item.path
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-100 hover:bg-blue-700'
                }`}
              >
                {item.icon} {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-300 hover:bg-blue-700 rounded-lg text-sm"
            >
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
