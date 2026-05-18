// ============================================================
// FILE: src/controllers/passengerController.js
// PURPOSE: Handles all passenger database operations
// Operations: INSERT only (as per exam spec for passengers)
// ============================================================

const db = require('../config/database');

/**
 * getAllPassengers - Retrieves all passengers from database
 * GET /api/passengers
 */
const getAllPassengers = async (req, res) => {
  try {
    // Select all columns from passenger table, newest first
    const [rows] = await db.execute(
      'SELECT * FROM passenger ORDER BY passengerID DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Get passengers error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch passengers' });
  }
};

/**
 * createPassenger - Adds a new passenger to the database
 * POST /api/passengers
 * Body: { firstName, lastName, telephone, nationalID, gender }
 */
const createPassenger = async (req, res) => {
  try {
    const { firstName, lastName, telephone, nationalID, gender } = req.body;

    // Validate all required fields
    if (!firstName || !lastName || !telephone || !nationalID || !gender) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required: firstName, lastName, telephone, nationalID, gender' 
      });
    }

    // Check if nationalID already exists (must be unique)
    const [existing] = await db.execute(
      'SELECT passengerID FROM passenger WHERE nationalID = ?', 
      [nationalID]
    );
    if (existing.length > 0) {
      return res.status(409).json({ 
        success: false, 
        message: 'A passenger with this National ID already exists' 
      });
    }

    // Insert the new passenger into the database
    const [result] = await db.execute(
      `INSERT INTO passenger (firstName, lastName, telephone, nationalID, gender) 
       VALUES (?, ?, ?, ?, ?)`,
      [firstName, lastName, telephone, nationalID, gender]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Passenger registered successfully',
      data: { passengerID: result.insertId, firstName, lastName, telephone, nationalID, gender }
    });

  } catch (error) {
    console.error('Create passenger error:', error);
    res.status(500).json({ success: false, message: 'Failed to register passenger' });
  }
};

module.exports = { getAllPassengers, createPassenger };
