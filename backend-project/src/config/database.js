// ============================================================
// FILE: src/config/database.js
// PURPOSE: MySQL database connection configuration
// Uses mysql2 library to connect to the BTBMS database
// ============================================================

const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool for better performance
// A pool maintains multiple connections and reuses them
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'BTBMS',
  waitForConnections: true,     // Wait if all connections are busy
  connectionLimit: 10,          // Max 10 simultaneous connections
  queueLimit: 0                 // Unlimited queued requests
});

// Test the database connection on startup
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully to BTBMS');
    connection.release(); // Always release connection back to pool
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1); // Stop server if DB connection fails
  }
};

testConnection();

module.exports = pool;
