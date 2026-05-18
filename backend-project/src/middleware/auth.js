// ============================================================
// FILE: src/middleware/auth.js
// PURPOSE: Session-based authentication middleware
// Protects API routes so only logged-in users can access them
// ============================================================

/**
 * requireAuth - Middleware that checks if user is logged in
 * If not logged in, returns 401 Unauthorized
 * If logged in, allows the request to proceed (calls next())
 */
const requireAuth = (req, res, next) => {
  // Check if session exists and user is stored in it
  if (req.session && req.session.user) {
    // User is authenticated - proceed to the route handler
    return next();
  }
  // User is not authenticated - reject the request
  return res.status(401).json({ 
    success: false, 
    message: 'Unauthorized. Please log in first.' 
  });
};

module.exports = { requireAuth };
