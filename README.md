# BTBMS - Bus Transport Booking Management System
## Kigali Express Bus Company | National Practical Exam 2025
### Developer: Nisingizwe Pacifique

---

## 📋 Project Overview
This is a full-stack web application for managing bus bookings for **Kigali Express Bus**, a transport company operating intercity routes connecting Kigali with Musanze, Huye, Rubavu, and Rwamagana.

**Tech Stack:**
- **Frontend:** React.js + Tailwind CSS + Axios
- **Backend:** Node.js + Express.js
- **Database:** MySQL (BTBMS)
- **Authentication:** Session-based login

---

## 🗂️ Project Structure
```
nisingizwe_pacifique_national_practical_exam_2025/
├── backend-project/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js      # MySQL connection pool
│   │   │   └── init.sql         # Database setup SQL script
│   │   ├── controllers/
│   │   │   ├── authController.js      # Login/logout
│   │   │   ├── passengerController.js # Passenger CRUD
│   │   │   ├── routeController.js     # Route CRUD
│   │   │   ├── bookingController.js   # Booking CRUD
│   │   │   └── reportController.js    # Reports
│   │   ├── middleware/
│   │   │   └── auth.js          # Session auth guard
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── passengerRoutes.js
│   │   │   ├── routeRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   └── reportRoutes.js
│   │   └── server.js            # Main Express server
│   ├── .env                     # Environment variables
│   └── package.json
│
├── frontend-project/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.js   # Global auth state
│   │   ├── components/
│   │   │   ├── Navbar.js        # Top navigation
│   │   │   ├── Layout.js        # Page wrapper
│   │   │   └── ProtectedRoute.js # Auth guard
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Dashboard.js     # Home dashboard
│   │   │   ├── Passengers.js    # Passenger management
│   │   │   ├── Routes.js        # Route management
│   │   │   ├── Bookings.js      # Booking management (CRUD)
│   │   │   └── Reports.js       # Monthly reports
│   │   ├── services/
│   │   │   └── api.js           # Axios API configuration
│   │   ├── App.js               # Root component + routing
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Tailwind CSS
│   ├── tailwind.config.js
│   └── package.json
│
├── ERD.md                       # Entity Relationship Diagram
└── README.md                    # This file
```

---

## ⚙️ SETUP INSTRUCTIONS

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server (v8 or higher)
- npm (comes with Node.js)

---

### STEP 1: Setup the MySQL Database

1. Open MySQL Workbench or MySQL command line
2. Run the SQL script at `backend-project/src/config/init.sql`

```sql
-- In MySQL Workbench or terminal:
mysql -u root -p < backend-project/src/config/init.sql
```

This will:
- Create the `BTBMS` database
- Create `passenger`, `route`, `booking`, `users` tables
- Insert the 4 default routes (KGL-MSZ, KGL-HUY, KGL-RBV, KGL-RWM)
- Create the default admin user (admin / admin123)

---

### STEP 2: Configure Backend Environment

1. Open `backend-project/.env`
2. Update your MySQL password:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password   ← CHANGE THIS
DB_NAME=BTBMS
PORT=5000
SESSION_SECRET=btbms_secret_key_2025
FRONTEND_URL=http://localhost:3000
```

---

### STEP 3: Install and Start the Backend

```bash
# Navigate to backend folder
cd backend-project

# Install dependencies (express, mysql2, cors, express-session, bcryptjs)
npm install

# Start the backend server
node src/server.js

# OR for auto-restart during development:
npx nodemon src/server.js
```

✅ Backend runs at: **http://localhost:5000**

---

### STEP 4: Install and Start the Frontend

Open a NEW terminal window:

```bash
# Navigate to frontend folder
cd frontend-project

# Install React and dependencies
npm install

# Start React development server
npm start
```

✅ Frontend runs at: **http://localhost:3000**

---

### STEP 5: Login to the System

Open browser at `http://localhost:3000`

```
Username: admin
Password: admin123
```

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/session | Check session |
| GET | /api/passengers | Get all passengers |
| POST | /api/passengers | Add passenger |
| GET | /api/routes | Get all routes |
| POST | /api/routes | Add route |
| GET | /api/bookings | Get all bookings |
| POST | /api/bookings | Create booking |
| PUT | /api/bookings/:id | Update booking |
| DELETE | /api/bookings/:id | Delete booking |
| GET | /api/reports/monthly?month=YYYY-MM | Monthly report |

---

## 🚌 Available Routes (Pre-loaded)

| Route Code | Origin | Destination | Price (RWF) | Tax (RWF) |
|-----------|--------|-------------|-------------|-----------|
| KGL-MSZ | Kigali | Musanze | 3,000 | 200 |
| KGL-HUY | Kigali | Huye | 2,500 | 150 |
| KGL-RBV | Kigali | Rubavu | 4,000 | 300 |
| KGL-RWM | Kigali | Rwamagana | 1,500 | 100 |

---

## 📊 CRUD Operations Summary

| Entity | Create | Read | Update | Delete |
|--------|--------|------|--------|--------|
| Passenger | ✅ | ✅ | ❌ | ❌ |
| Route | ✅ | ✅ | ❌ | ❌ |
| Booking | ✅ | ✅ | ✅ | ✅ |

*(As per exam specification)*

---

*Developed by Nisingizwe Pacifique | National Practical Exam 2025*
