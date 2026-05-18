// ============================================================
// FILE: src/controllers/bookingController.js
// PURPOSE: Handles all booking CRUD operations
// Booking has full CRUD: Create, Read, Update, Delete
// (as specified in exam: delete/update/retrieve on booking only)
// ============================================================

const db = require('../config/database');

/**
 * getAllBookings - Retrieves all bookings with passenger and route details
 * GET /api/bookings
 * Uses JOIN to get passenger name and route info alongside booking data
 */
const getAllBookings = async (req, res) => {
  try {
    // JOIN booking with passenger and route tables to get full details
    const [rows] = await db.execute(`
      SELECT 
        b.bookingID,
        b.seatNumber,
        b.travelDate,
        b.paymentStatus,
        b.passengerID,
        b.routeCode,
        p.firstName,
        p.lastName,
        p.telephone,
        r.origin,
        r.destination,
        r.ticketPrice,
        r.distanceKm
      FROM booking b
      JOIN passenger p ON b.passengerID = p.passengerID
      JOIN route r ON b.routeCode = r.routeCode
      ORDER BY b.bookingID DESC
    `);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch bookings' });
  }
};

/**
 * getBookingById - Retrieves a single booking by its ID
 * GET /api/bookings/:id
 */
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute(`
      SELECT 
        b.*, 
        p.firstName, p.lastName, p.telephone,
        r.origin, r.destination, r.ticketPrice
      FROM booking b
      JOIN passenger p ON b.passengerID = p.passengerID
      JOIN route r ON b.routeCode = r.routeCode
      WHERE b.bookingID = ?
    `, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch booking' });
  }
};

/**
 * createBooking - Creates a new booking record
 * POST /api/bookings
 * Body: { seatNumber, travelDate, paymentStatus, passengerID, routeCode }
 */
const createBooking = async (req, res) => {
  try {
    const { seatNumber, travelDate, paymentStatus, passengerID, routeCode } = req.body;

    // Validate required fields
    if (!seatNumber || !travelDate || !passengerID || !routeCode) {
      return res.status(400).json({ 
        success: false, 
        message: 'Required fields: seatNumber, travelDate, passengerID, routeCode' 
      });
    }

    // Verify the passenger exists before creating booking
    const [passenger] = await db.execute(
      'SELECT passengerID FROM passenger WHERE passengerID = ?', 
      [passengerID]
    );
    if (passenger.length === 0) {
      return res.status(404).json({ success: false, message: 'Passenger not found' });
    }

    // Verify the route exists before creating booking
    const [route] = await db.execute(
      'SELECT routeCode FROM route WHERE routeCode = ?', 
      [routeCode]
    );
    if (route.length === 0) {
      return res.status(404).json({ success: false, message: 'Route not found' });
    }

    // Check if seat is already booked on the same route and date
    const [seatCheck] = await db.execute(
      `SELECT bookingID FROM booking 
       WHERE seatNumber = ? AND routeCode = ? AND travelDate = ? AND paymentStatus != 'Cancelled'`,
      [seatNumber, routeCode, travelDate]
    );
    if (seatCheck.length > 0) {
      return res.status(409).json({ 
        success: false, 
        message: 'This seat is already booked on this route and date' 
      });
    }

    // Insert the new booking
    const [result] = await db.execute(
      `INSERT INTO booking (seatNumber, travelDate, paymentStatus, passengerID, routeCode) 
       VALUES (?, ?, ?, ?, ?)`,
      [seatNumber, travelDate, paymentStatus || 'Pending', passengerID, routeCode]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Booking created successfully',
      data: { bookingID: result.insertId }
    });

  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ success: false, message: 'Failed to create booking' });
  }
};

/**
 * updateBooking - Updates an existing booking
 * PUT /api/bookings/:id
 * Body: { seatNumber, travelDate, paymentStatus, passengerID, routeCode }
 */
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { seatNumber, travelDate, paymentStatus, passengerID, routeCode } = req.body;

    // Check booking exists
    const [existing] = await db.execute(
      'SELECT bookingID FROM booking WHERE bookingID = ?', 
      [id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Update the booking with new values
    await db.execute(
      `UPDATE booking 
       SET seatNumber = ?, travelDate = ?, paymentStatus = ?, passengerID = ?, routeCode = ?
       WHERE bookingID = ?`,
      [seatNumber, travelDate, paymentStatus, passengerID, routeCode, id]
    );

    res.json({ 
      success: true, 
      message: 'Booking updated successfully' 
    });

  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ success: false, message: 'Failed to update booking' });
  }
};

/**
 * deleteBooking - Permanently removes a booking from the database
 * DELETE /api/bookings/:id
 */
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    // Check booking exists before deleting
    const [existing] = await db.execute(
      'SELECT bookingID FROM booking WHERE bookingID = ?', 
      [id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Delete the booking record
    await db.execute('DELETE FROM booking WHERE bookingID = ?', [id]);

    res.json({ 
      success: true, 
      message: 'Booking deleted successfully' 
    });

  } catch (error) {
    console.error('Delete booking error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete booking' });
  }
};

module.exports = { 
  getAllBookings, 
  getBookingById, 
  createBooking, 
  updateBooking, 
  deleteBooking 
};
