// ============================================================
// FILE: src/routes/routeRoutes.js
// PURPOSE: Defines bus route API endpoints
// ============================================================
const express = require('express');
const router = express.Router();
const { getAllRoutes, createRoute } = require('../controllers/routeController');
const { requireAuth } = require('../middleware/auth');

// GET  /api/routes   - Get all routes (protected)
router.get('/', requireAuth, getAllRoutes);

// POST /api/routes   - Add new route (protected)
router.post('/', requireAuth, createRoute);

module.exports = router;
