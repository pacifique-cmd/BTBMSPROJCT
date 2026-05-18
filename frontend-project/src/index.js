// ============================================================
// FILE: src/index.js
// PURPOSE: React application entry point
// Mounts the React app into the HTML div#root element
// Imports global CSS (Tailwind) here
// ============================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // Import Tailwind CSS styles
import App from './App';

// Create a React root and render the App component
// This attaches React to the <div id="root"> in public/index.html
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* StrictMode helps detect potential problems in development */}
    <App />
  </React.StrictMode>
);
