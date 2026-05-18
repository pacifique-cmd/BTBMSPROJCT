// ============================================================
// FILE: src/routes/authRoutes.js
// PURPOSE: Defines authentication API endpoints
// ============================================================

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../config/database.js');

const {
  login,
  logout,
  checkSession
} = require('../controllers/authController');


// ============================================================
// REGISTER NEW USER
// POST /api/auth/register
// ============================================================
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  // Check if fields are empty
  if (!username || !password) {
    return res.status(400).json({
      message: 'Username and password required'
    });
  }

  try {
    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    db.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword],
      (err, result) => {

        if (err) {
          console.error(err);

          return res.status(500).json({
            message: 'Error registering user'
          });
        }

        res.status(201).json({
          message: 'User registered successfully'
        });
      }
    );

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Server error'
    });
  }
});


// ============================================================
// LOGIN
// POST /api/auth/login
// ============================================================
router.post('/login', login);


// ============================================================
// LOGOUT
// POST /api/auth/logout
// ============================================================
router.post('/logout', logout);


// ============================================================
// CHECK SESSION
// GET /api/auth/session
// ============================================================
router.get('/session', checkSession);


module.exports = router;