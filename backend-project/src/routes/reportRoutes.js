// ============================================================
// FILE: src/routes/reportRoutes.js
// PURPOSE: Defines reporting API endpoints
// ============================================================
const express = require('express');
const router = express.Router();
const { getMonthlyReport, getDailyRevenue } = require('../controllers/reportController');
const { requireAuth } = require('../middleware/auth');

// GET /api/reports/monthly?month=YYYY-MM  - Monthly booking report (protected)
router.get('/monthly', requireAuth, getMonthlyReport);

// GET /api/reports/daily?date=YYYY-MM-DD  - Daily revenue report (protected)
router.get('/daily', requireAuth, getDailyRevenue);

module.exports = router;
