// ============================================================
// FILE: src/routes/bookingRoutes.js
// PURPOSE: Defines booking API endpoints (full CRUD)
// Booking supports: Create, Read, Update, Delete
// ============================================================
const express = require('express');
const router = express.Router();
const { 
  getAllBookings, 
  getBookingById, 
  createBooking, 
  updateBooking, 
  deleteBooking 
} = require('../controllers/bookingController');
const { requireAuth } = require('../middleware/auth');

// GET    /api/bookings       - Get all bookings (protected)
router.get('/', requireAuth, getAllBookings);

// GET    /api/bookings/:id   - Get single booking by ID (protected)
router.get('/:id', requireAuth, getBookingById);

// POST   /api/bookings       - Create new booking (protected)
router.post('/', requireAuth, createBooking);

// PUT    /api/bookings/:id   - Update existing booking (protected)
router.put('/:id', requireAuth, updateBooking);

// DELETE /api/bookings/:id   - Delete a booking (protected)
router.delete('/:id', requireAuth, deleteBooking);

module.exports = router;
