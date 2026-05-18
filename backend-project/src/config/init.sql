-- ============================================================
-- FILE: src/config/init.sql
-- PURPOSE: Creates the BTBMS database and all required tables
-- Run this script once before starting the backend server
-- ============================================================

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS BTBMS;

-- Switch to the BTBMS database
USE BTBMS;

-- ============================================================
-- TABLE: passenger
-- Stores all passenger personal information
-- passengerID is the PRIMARY KEY (auto-incremented)
-- ============================================================
CREATE TABLE IF NOT EXISTS passenger (
  passengerID INT AUTO_INCREMENT PRIMARY KEY,   -- Unique ID for each passenger
  firstName VARCHAR(50) NOT NULL,               -- Passenger's first name
  lastName VARCHAR(50) NOT NULL,                -- Passenger's last name
  telephone VARCHAR(20) NOT NULL,               -- Contact phone number
  nationalID VARCHAR(20) NOT NULL UNIQUE,       -- Rwanda national ID (must be unique)
  gender ENUM('Male', 'Female', 'Other') NOT NULL  -- Gender field
);

-- ============================================================
-- TABLE: route
-- Stores all available bus routes with pricing
-- routeCode is the PRIMARY KEY (manually entered, e.g. KGL-MSZ)
-- ============================================================
CREATE TABLE IF NOT EXISTS route (
  routeCode VARCHAR(20) PRIMARY KEY,            -- Unique route code (e.g., KGL-MSZ)
  origin VARCHAR(100) NOT NULL,                 -- Departure city
  destination VARCHAR(100) NOT NULL,            -- Arrival city
  distanceKm DECIMAL(10,2) NOT NULL,            -- Distance in kilometers
  ticketPrice DECIMAL(10,2) NOT NULL            -- Ticket price in RWF
);

-- ============================================================
-- TABLE: booking
-- Stores all seat/ticket booking records
-- bookingID is the PRIMARY KEY
-- passengerID is a FOREIGN KEY referencing passenger table
-- routeCode is a FOREIGN KEY referencing route table
-- ============================================================
CREATE TABLE IF NOT EXISTS booking (
  bookingID INT AUTO_INCREMENT PRIMARY KEY,     -- Unique booking reference
  seatNumber VARCHAR(10) NOT NULL,              -- Seat number on the bus
  travelDate DATE NOT NULL,                     -- Date of travel
  paymentStatus ENUM('Paid', 'Pending', 'Cancelled') DEFAULT 'Pending',  -- Payment state
  passengerID INT NOT NULL,                     -- Links to passenger table
  routeCode VARCHAR(20) NOT NULL,               -- Links to route table
  -- Define foreign key constraints for data integrity
  FOREIGN KEY (passengerID) REFERENCES passenger(passengerID) ON DELETE CASCADE,
  FOREIGN KEY (routeCode) REFERENCES route(routeCode) ON DELETE CASCADE
);

-- ============================================================
-- TABLE: users
-- Stores login credentials for operations staff
-- Passwords are stored as bcrypt hashes (never plain text)
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,         -- Login username
  password VARCHAR(255) NOT NULL,               -- Bcrypt hashed password
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INSERT DEFAULT ROUTES (from exam specification)
-- These are the 4 routes Kigali Express Bus operates
-- ============================================================
INSERT IGNORE INTO route (routeCode, origin, destination, distanceKm, ticketPrice) VALUES
  ('KGL-MSZ', 'Kigali', 'Musanze', 112, 3000),
  ('KGL-HUY', 'Kigali', 'Huye', 130, 2500),
  ('KGL-RBV', 'Kigali', 'Rubavu', 157, 4000),
  ('KGL-RWM', 'Kigali', 'Rwamagana', 57, 1500);

-- ============================================================
-- INSERT DEFAULT ADMIN USER
-- Username: admin | Password: admin123
-- Password hash generated with bcrypt (saltRounds=10)
-- ============================================================
INSERT IGNORE INTO users (username, password) VALUES
  ('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Show confirmation
SELECT 'BTBMS Database initialized successfully!' AS Status;
SELECT * FROM route;
