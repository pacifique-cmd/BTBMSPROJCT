// ============================================================
// FILE: src/server.js
// PURPOSE: Main Express.js server entry point
// Sets up middleware, routes, and starts the HTTP server
// Kigali Express Bus - BTBMS Backend API
// ============================================================

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const bodyParser = require('body-parser');
require('dotenv').config();

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================
// MIDDLEWARE SETUP
// Middleware runs on every request before route handlers
// ============================================================

// CORS - Allow requests from the React frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,          // Allow cookies/sessions to be sent
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body Parser - Parse JSON request bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Express Session - For session-based authentication
// Sessions are stored in memory (use a DB store for production)
app.use(session({
  secret: process.env.SESSION_SECRET || 'btbms_secret_2025',
  resave: false,              // Don't save session if unmodified
  saveUninitialized: false,   // Don't create session until something is stored
  cookie: {
    secure: false,            // Set to true in production with HTTPS
    httpOnly: true,           // Prevent XSS attacks
    maxAge: 24 * 60 * 60 * 1000  // Session expires in 24 hours
  }
}));

// ============================================================
// IMPORT ROUTE FILES
// Each route file handles a specific resource
// ============================================================
const authRoutes = require('./routes/authRoutes');
const passengerRoutes = require('./routes/passengerRoutes');
const routeRoutes = require('./routes/routeRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const reportRoutes = require('./routes/reportRoutes');

// ============================================================
// REGISTER API ROUTES
// All API endpoints are prefixed with /api
// ============================================================
app.use('/api/auth', authRoutes);           // Authentication endpoints
app.use('/api/passengers', passengerRoutes); // Passenger management
app.use('/api/routes', routeRoutes);         // Bus route management
app.use('/api/bookings', bookingRoutes);     // Booking management (full CRUD)
app.use('/api/reports', reportRoutes);       // Reports generation

// ============================================================
// ROOT ENDPOINT - Health check
// ============================================================
app.get('/', (req, res) => {
  res.json({ 
    message: 'BTBMS API is running',
    version: '1.0.0',
    company: 'Kigali Express Bus',
    endpoints: ['/api/auth', '/api/passengers', '/api/routes', '/api/bookings', '/api/reports']
  });
});

// ============================================================
// GLOBAL ERROR HANDLER
// Catches any unhandled errors from route handlers
// ============================================================
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error' 
  });
});

// ============================================================
// START THE SERVER
// ============================================================
app.listen(PORT, () => {
  console.log(`🚌 BTBMS Backend Server running on http://localhost:${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
  console.log(`🏙️  Kigali Express Bus Management System`);
});

module.exports = app;
