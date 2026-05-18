// ============================================================
// FILE: src/components/Layout.js
// PURPOSE: Shared layout wrapper for all authenticated pages
// Includes the Navbar and a content area below it
// ============================================================

import React from 'react';
import Navbar from './Navbar';

/**
 * Layout - Wraps all protected pages with consistent structure
 * @param {children} - The page content rendered inside
 */
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation Bar - always visible */}
      <Navbar />
      
      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;
