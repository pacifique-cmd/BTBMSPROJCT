// ============================================================
// FILE: src/controllers/authController.js
// PURPOSE: Handles user login, logout, and session management
// Uses bcryptjs to securely compare passwords
// ============================================================

const bcrypt = require('bcryptjs');
const db = require('../config/database');

/**
 * login - Authenticates a user with username and password
 * POST /api/auth/login
 * Body: { username, password }
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate that both fields are provided
    if (!username || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }

    // Query the database for the user by username
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE username = ?', 
      [username]
    );

    // Check if user exists
    if (rows.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid username or password' 
      });
    }

    const user = rows[0];

    // Compare provided password with stored bcrypt hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid username or password' 
      });
    }

    // Store user info in session (session-based auth)
    req.session.user = {
      id: user.id,
      username: user.username
    };

    res.json({ 
      success: true, 
      message: 'Login successful',
      user: { id: user.id, username: user.username }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

/**
 * logout - Destroys the user session
 * POST /api/auth/logout
 */
const logout = (req, res) => {
  // Destroy the session to log the user out
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Logout failed' });
    }
    res.clearCookie('connect.sid'); // Clear the session cookie
    res.json({ success: true, message: 'Logged out successfully' });
  });
};

/**
 * checkSession - Returns current session status
 * GET /api/auth/session
 */
const checkSession = (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ 
      success: true, 
      loggedIn: true, 
      user: req.session.user 
    });
  }
  res.json({ success: true, loggedIn: false });
};

module.exports = { login, logout, checkSession };
