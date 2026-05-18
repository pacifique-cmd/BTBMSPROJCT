// ============================================================
// FILE: src/routes/passengerRoutes.js
// PURPOSE: Defines passenger API endpoints
// All routes protected by requireAuth middleware
// ============================================================
const express = require('express');
const router = express.Router();
const { getAllPassengers, createPassenger } = require('../controllers/passengerController');
const { requireAuth } = require('../middleware/auth');

// GET  /api/passengers     - Get all passengers (protected)
router.get('/', requireAuth, getAllPassengers);

// POST /api/passengers     - Add new passenger (protected)
router.post('/', requireAuth, createPassenger);

module.exports = router;
