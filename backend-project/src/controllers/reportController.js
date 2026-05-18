// ============================================================
// FILE: src/controllers/reportController.js
// PURPOSE: Generates revenue and booking reports
// Monthly passenger booking report as specified in exam
// ============================================================

const db = require('../config/database');

/**
 * getMonthlyReport - Generates monthly passenger booking report
 * GET /api/reports/monthly?month=YYYY-MM
 * Returns: firstName, lastName, Route, seatNumber, travelDate, ticketPrice, paymentStatus
 * This is the exact report format specified in the exam
 */
const getMonthlyReport = async (req, res) => {
  try {
    const { month } = req.query; // Expected format: YYYY-MM (e.g., 2025-01)

    let query;
    let params = [];

    if (month) {
      // Filter by specific month if provided
      query = `
        SELECT 
          p.firstName,
          p.lastName,
          CONCAT(r.origin, ' - ', r.destination) AS Route,
          b.seatNumber,
          b.travelDate,
          r.ticketPrice,
          b.paymentStatus,
          b.bookingID,
          b.routeCode
        FROM booking b
        JOIN passenger p ON b.passengerID = p.passengerID
        JOIN route r ON b.routeCode = r.routeCode
        WHERE DATE_FORMAT(b.travelDate, '%Y-%m') = ?
        ORDER BY b.travelDate ASC, p.lastName ASC
      `;
      params = [month];
    } else {
      // Return all bookings if no month filter
      query = `
        SELECT 
          p.firstName,
          p.lastName,
          CONCAT(r.origin, ' - ', r.destination) AS Route,
          b.seatNumber,
          b.travelDate,
          r.ticketPrice,
          b.paymentStatus,
          b.bookingID,
          b.routeCode
        FROM booking b
        JOIN passenger p ON b.passengerID = p.passengerID
        JOIN route r ON b.routeCode = r.routeCode
        ORDER BY b.travelDate DESC, p.lastName ASC
      `;
    }

    const [rows] = await db.execute(query, params);

    // Calculate summary statistics for the report
    const totalRevenue = rows
      .filter(r => r.paymentStatus === 'Paid')
      .reduce((sum, r) => sum + parseFloat(r.ticketPrice), 0);

    const totalBookings = rows.length;
    const paidBookings = rows.filter(r => r.paymentStatus === 'Paid').length;
    const pendingBookings = rows.filter(r => r.paymentStatus === 'Pending').length;
    const cancelledBookings = rows.filter(r => r.paymentStatus === 'Cancelled').length;

    res.json({ 
      success: true, 
      data: rows,
      summary: {
        totalBookings,
        paidBookings,
        pendingBookings,
        cancelledBookings,
        totalRevenue,
        reportMonth: month || 'All Time'
      }
    });

  } catch (error) {
    console.error('Monthly report error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate report' });
  }
};

/**
 * getDailyRevenue - Generates daily revenue summary
 * GET /api/reports/daily?date=YYYY-MM-DD
 */
const getDailyRevenue = async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date || new Date().toISOString().split('T')[0];

    const [rows] = await db.execute(`
      SELECT 
        r.routeCode,
        CONCAT(r.origin, ' - ', r.destination) AS Route,
        COUNT(b.bookingID) AS totalBookings,
        SUM(CASE WHEN b.paymentStatus = 'Paid' THEN r.ticketPrice ELSE 0 END) AS revenue
      FROM booking b
      JOIN route r ON b.routeCode = r.routeCode
      WHERE b.travelDate = ?
      GROUP BY r.routeCode, r.origin, r.destination
      ORDER BY revenue DESC
    `, [targetDate]);

    const totalDailyRevenue = rows.reduce((sum, r) => sum + parseFloat(r.revenue || 0), 0);

    res.json({ 
      success: true, 
      data: rows,
      totalRevenue: totalDailyRevenue,
      date: targetDate
    });

  } catch (error) {
    console.error('Daily revenue error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate daily revenue' });
  }
};

module.exports = { getMonthlyReport, getDailyRevenue };
