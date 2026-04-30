# Yatara

Yatara is a full-stack tourism management web application for planning and managing Sri Lanka travel bookings.

The platform includes:
- A React frontend for customers, staff, and admins
- An Express + MongoDB backend API
- JWT authentication with role-based access control

## Table of Contents

1. Project Summary
2. Core Features
3. Tech Stack
4. Folder Structure
5. Architecture and Flow
6. Data Models
7. API Endpoints
8. Validation and Business Rules
9. Frontend Routes
10. Environment Variables
11. Local Setup
12. Available Scripts
13. Current Module Status
14. Error Handling
15. Security Notes
16. Future Improvements
17. License

## 1. Project Summary

Yatara helps users discover travel plans, submit booking requests, and track bookings.  
Admin and staff users can monitor and manage all booking activity from a dedicated dashboard.

Main capabilities:
- User registration and login
- Customer booking creation and updates
- Booking status workflow
- Admin and staff operational management
- Protected route access by role

## 2. Core Features

- Authentication
- JWT-based sign up, sign in, and profile fetch
- Roles: customer, staff, admin

- Booking Management
- Customer can create bookings
- Customer can view personal bookings
- Customer can edit eligible pending bookings
- Customer can cancel pending or confirmed bookings
- Admin and staff can view and update all bookings
- Admin can perform soft delete (cancel booking)

- Travel Planning
- Package listing from API
- Vehicle listing from API
- Local fallback package and vehicle options in frontend booking form

- Admin Area
- Dashboard statistics and recent bookings
- Booking search, filter, status updates, and cancellation
- Users and Vehicles pages prepared as UI modules for further backend integration

## 3. Tech Stack

Frontend:
- React
- Vite
- React Router
- Axios
- React Hot Toast
- React Icons
- Tailwind CSS

Backend:
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- cors
- dotenv

## 4. Folder Structure

~~~text
yatara/
├─ README.md
├─ backend/
│  ├─ package.json
│  ├─ server.js
│  ├─ config/
│  │  └─ db.js
│  ├─ controllers/
│  │  ├─ authController.js
│  │  ├─ bookingController.js
│  │  ├─ packageController.js
│  │  └─ vehicleController.js
│  ├─ middleware/
│  │  ├─ authMiddleware.js
│  │  └─ errorMiddleware.js
│  ├─ models/
│  │  ├─ User.js
│  │  ├─ Booking.js
│  │  ├─ Package.js
│  │  └─ Vehicle.js
│  ├─ routes/
│  │  ├─ authRoutes.js
│  │  ├─ bookingRoutes.js
│  │  ├─ packageRoutes.js
│  │  └─ vehicleRoutes.js
│  └─ utils/
│     └─ generateToken.js
└─ yatara-frontend/
   ├─ package.json
   ├─ vite.config.js
   ├─ index.html
   ├─ public/
   └─ src/
      ├─ App.jsx
      ├─ main.jsx
      ├─ index.css
      ├─ assets/
      ├─ components/
      ├─ context/
      ├─ pages/
      └─ services/