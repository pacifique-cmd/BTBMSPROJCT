// ============================================================
// FILE: src/controllers/routeController.js
// PURPOSE: Handles all route database operations
// Operations: INSERT only (as per exam spec for routes)
// ============================================================

const db = require('../config/database');

/**
 * getAllRoutes - Retrieves all bus routes from database
 * GET /api/routes
 */
const getAllRoutes = async (req, res) => {
  try {
    // Get all routes ordered by route code
    const [rows] = await db.execute(
      'SELECT * FROM route ORDER BY routeCode'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Get routes error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch routes' });
  }
};

/**
 * createRoute - Adds a new bus route to the database
 * POST /api/routes
 * Body: { routeCode, origin, destination, distanceKm, ticketPrice }
 */
const createRoute = async (req, res) => {
  try {
    const { routeCode, origin, destination, distanceKm, ticketPrice } = req.body;

    // Validate all required fields
    if (!routeCode || !origin || !destination || !distanceKm || !ticketPrice) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields required: routeCode, origin, destination, distanceKm, ticketPrice' 
      });
    }

    // Check if routeCode already exists
    const [existing] = await db.execute(
      'SELECT routeCode FROM route WHERE routeCode = ?', 
      [routeCode]
    );
    if (existing.length > 0) {
      return res.status(409).json({ 
        success: false, 
        message: 'A route with this code already exists' 
      });
    }

    // Insert the new route
    await db.execute(
      `INSERT INTO route (routeCode, origin, destination, distanceKm, ticketPrice) 
       VALUES (?, ?, ?, ?, ?)`,
      [routeCode, origin, destination, distanceKm, ticketPrice]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Route added successfully',
      data: { routeCode, origin, destination, distanceKm, ticketPrice }
    });

  } catch (error) {
    console.error('Create route error:', error);
    res.status(500).json({ success: false, message: 'Failed to add route' });
  }
};

module.exports = { getAllRoutes, createRoute };
