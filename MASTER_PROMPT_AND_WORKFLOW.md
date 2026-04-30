# YATARA - Master Prompt & Workflow Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Architecture & Design Patterns](#architecture--design-patterns)
4. [Design System & Styling Guide](#design-system--styling-guide)
5. [Project Structure](#project-structure)
6. [Data Models & Schema](#data-models--schema)
7. [API Architecture & Endpoints](#api-architecture--endpoints)
8. [Frontend Routes & Navigation](#frontend-routes--navigation)
9. [Authentication & Authorization](#authentication--authorization)
10. [Development Workflows](#development-workflows)
11. [Component System](#component-system)
12. [Error Handling Strategy](#error-handling-strategy)
13. [Security & Best Practices](#security--best-practices)
14. [Development Environment Setup](#development-environment-setup)
15. [Future Enhancements](#future-enhancements)

---

## 🎯 Project Overview

**Project Name:** Yatara  
**Description:** A full-stack tourism management web application for planning and managing Sri Lanka travel bookings.  
**Current Status:** MVP Development (Core features implemented, UI modules prepared)

### Core Objectives
- Empower users to discover and book travel plans in Sri Lanka
- Enable customers to submit booking requests with real-time tracking
- Provide admin/staff comprehensive booking management dashboard
- Implement role-based access control with JWT authentication
- Deliver modern, responsive UI with glassmorphism design patterns

### Key Features
✅ User Registration & Authentication (JWT)  
✅ Role-Based Access Control (Customer, Staff, Admin)  
✅ Customer Booking Creation & Management  
✅ Admin Booking Monitoring Dashboard  
✅ Package & Vehicle Listings  
✅ Booking Status Workflow (Pending → Confirmed → Completed/Cancelled)  
⏳ Advanced Filtering & Search (Admin)  
⏳ Booking History & Analytics  
⏳ Email Notifications  

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.2.4 | UI framework |
| Vite | 8.0.1 | Build tool & dev server |
| React Router | 7.13.1 | Client-side routing |
| Axios | 1.13.6 | HTTP client with interceptors |
| Tailwind CSS | 4.2.2 | Utility-first CSS framework |
| React Hot Toast | 2.6.0 | Toast notifications |
| React Icons | 5.6.0 | Icon library |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | Latest | JavaScript runtime |
| Express | 4.21.2 | Web framework |
| MongoDB | Latest | NoSQL database |
| Mongoose | 8.9.5 | MongoDB ODM |
| JWT | 9.0.2 | Token-based authentication |
| bcryptjs | 2.4.3 | Password hashing |
| CORS | 2.8.5 | Cross-origin requests |
| dotenv | 16.4.5 | Environment variables |

### Development Tools
- Nodemon (Hot reload backend)
- ESLint (Code linting)
- Autoprefixer (CSS prefix optimization)

---

## 🏗️ Architecture & Design Patterns

### Frontend Architecture
```
Context API (State Management)
    ↓
AuthContext (User & Authentication State)
    ↓
Protected Routes (Role-based Access)
    ↓
Layout Components (CustomerLayout, AdminLayout)
    ↓
Page Components (Business Logic)
    ↓
UI Components (Reusable & Styled)
```

### Backend Architecture
```
Express Server
    ↓
Middleware (CORS, JSON Parser, Auth, Error Handling)
    ↓
Routes (Auth, Bookings, Packages, Vehicles)
    ↓
Controllers (Business Logic)
    ↓
Models (MongoDB Schemas)
    ↓
Database (MongoDB)
```

### Design Patterns Used
- **MVC Pattern (Backend):** Models, Controllers, Routes separation
- **Component Pattern (Frontend):** Reusable UI components with composition
- **Context Pattern:** Global state management with React Context
- **Protected Routes Pattern:** Role-based access control wrapper
- **API Interceptor Pattern:** Automatic token attachment to requests
- **Error Boundary Pattern:** Centralized error handling middleware
- **Glassmorphism UI Pattern:** Modern frosted glass effect design

---

## 🎨 Design System & Styling Guide

### Color Palette
```css
Primary Background:   #020617 (Dark Navy)
Sidebar Background:   #052E2B (Dark Teal)
Card Background:      #064E3B (Teal)
Accent Color:         #10B981 (Emerald Green)
Text Primary:         #E6F4F1 (Light Cyan)
Text Secondary:       rgba(230, 244, 241, 0.7)
Border Color:         rgba(16, 185, 129, 0.22-0.45)
```

### Typography
```css
Font Family (Body):    "Manrope" (400, 500, 600, 700, 800)
Font Family (Display): "Playfair Display" (500, 600, 700)
Base Font Size:        16px
Line Height:           1.5
```

### Design Elements

#### Glassmorphism Component `.glass-surface`
```css
border-radius:      20px
border:             1px solid rgba(16, 185, 129, 0.22)
background:         rgba(6, 78, 59, 0.5)
backdrop-filter:    blur(14px)
box-shadow:         0 12px 38px rgba(16, 185, 129, 0.14),
                    inset 0 1px 0 rgba(230, 244, 241, 0.08)
```

#### Glassmorphism Component `.glass-sidebar`
```css
border-radius:      20px
border:             1px solid rgba(16, 185, 129, 0.28)
background:         rgba(5, 46, 43, 0.68)
backdrop-filter:    blur(16px)
box-shadow:         0 12px 34px rgba(16, 185, 129, 0.2)
```

#### Reveal Animation
```css
.reveal {
  opacity:            0
  transform:          translateY(22px)
  transition:         820ms cubic-bezier(0.22, 1, 0.36, 1)
}

.reveal-visible {
  opacity:            1
  transform:          translateY(0)
}
```

### Button Styles
```javascript
Variants:
  - primary:    Green accent with shadow glow
  - secondary:  Muted green with hover effect
  - outline:    Border only with transparent fill
  - danger:     Red for destructive actions

Sizes:
  - sm:  px-3 py-1.5 text-sm
  - md:  px-4 py-2 text-base
  - lg:  px-6 py-3 text-lg
```

### Spacing & Sizing
- Border Radius: 20px (components), 12px (toasts)
- Padding: 6px (p-6), 8px (p-8) for sections
- Gap: Standard Tailwind spacing (gap-3, gap-4, gap-6)
- Responsive: Mobile-first with md: breakpoint

### Theme Implementation
- **CSS Variables** for colors in `:root`
- **Tailwind Classes** for layout and responsive design
- **CSS Backdrop-filter** for glass effect
- **Radial Gradients** in body background

---

## 📁 Project Structure

```
yatara/
├── README.md
├── MASTER_PROMPT_AND_WORKFLOW.md (This file)
│
├── backend/
│   ├── package.json
│   ├── server.js (Main entry point)
│   ├── config/
│   │   └── db.js (MongoDB connection)
│   ├── controllers/
│   │   ├── authController.js (Login, Register, Profile)
│   │   ├── bookingController.js (CRUD booking operations)
│   │   ├── packageController.js (Package API responses)
│   │   └── vehicleController.js (Vehicle API responses)
│   ├── middleware/
│   │   ├── authMiddleware.js (JWT verification, Role authorization)
│   │   └── errorMiddleware.js (Centralized error handling)
│   ├── models/
│   │   ├── User.js (User schema with password hashing)
│   │   ├── Booking.js (Booking schema with references)
│   │   ├── Package.js (Package schema)
│   │   └── Vehicle.js (Vehicle schema)
│   ├── routes/
│   │   ├── authRoutes.js (/api/auth/*)
│   │   ├── bookingRoutes.js (/api/bookings/*)
│   │   ├── packageRoutes.js (/api/packages/*)
│   │   └── vehicleRoutes.js (/api/vehicles/*)
│   └── utils/
│       └── generateToken.js (JWT token generation)
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js (Vite + React + Tailwind setup)
│   ├── eslint.config.js (Linting rules)
│   ├── index.html (Entry HTML)
│   ├── public/ (Static assets)
│   │
│   └── src/
│       ├── App.jsx (Root routing component)
│       ├── main.jsx (ReactDOM.render entry)
│       ├── index.css (Global styles with Tailwind)
│       │
│       ├── assets/
│       │   └── sriLankaCdnAssets.js (Mock data for packages/vehicles)
│       │
│       ├── context/
│       │   └── AuthContext.jsx (Global auth state & functions)
│       │
│       ├── services/
│       │   └── api.js (Axios instance with interceptors)
│       │
│       ├── components/
│       │   ├── auth/
│       │   │   └── ProtectedRoute.jsx (Role-based route protection)
│       │   ├── layout/
│       │   │   ├── AdminLayout.jsx (Admin sidebar + outlet)
│       │   │   ├── CustomerLayout.jsx (Customer nav + outlet)
│       │   │   ├── Sidebar.jsx (Admin navigation)
│       │   │   └── Footer.jsx (Global footer)
│       │   └── ui/
│       │       ├── Button.jsx (Reusable button component)
│       │       ├── Card.jsx (Reusable card/container)
│       │       ├── Input.jsx (Form input component)
│       │       ├── Table.jsx (Data table component)
│       │       └── WhatsAppWidget.jsx (WhatsApp contact widget)
│       │
│       └── pages/
│           ├── Welcome.jsx (Landing page)
│           ├── SignIn.jsx (Login form)
│           ├── SignUp.jsx (Registration form)
│           ├── Admin/
│           │   ├── Dashboard.jsx (Stats & overview)
│           │   ├── BookingsManagement.jsx (Search, filter, update status)
│           │   ├── Users.jsx (User management - UI ready)
│           │   └── Vehicles.jsx (Vehicle management - UI ready)
│           └── Customer/
│               ├── MyBookings.jsx (Customer booking list & details)
│               └── Plans.jsx (Available packages & booking form)
```

---

## 💾 Data Models & Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String,
  role: Enum ['customer', 'staff', 'admin'] (default: 'customer'),
  createdAt: Timestamp,
  updatedAt: Timestamp
}

Methods:
- matchPassword(enteredPassword): Boolean (async)
- Pre-save hook: Auto-hash password with bcryptjs (salt: 10)
```

### Booking Model
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User, required),
  package: ObjectId (ref: Package),
  vehicle: ObjectId (ref: Vehicle),
  bookingDate: Date (required),
  endDate: Date,
  destination: String,
  numberOfPeople: Number (required),
  specialRequests: String,
  status: Enum ['pending', 'confirmed', 'cancelled', 'completed'],
  pickupLocation: String,
  totalPrice: Number,
  createdAt: Timestamp,
  updatedAt: Timestamp
}

Status Workflow:
pending → confirmed → completed
       ↘ pending → cancelled
       ↘ confirmed → cancelled
```

### Package Model
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  destination: String,
  duration: Number,
  price: Number,
  images: [String],
  activities: [String],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Vehicle Model
```javascript
{
  _id: ObjectId,
  name: String,
  type: String (e.g., 'sedan', 'van', 'suv'),
  seats: Number,
  pricePerDay: Number,
  availability: Boolean,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

---

## 🔌 API Architecture & Endpoints

### Base URL
```
Development: http://localhost:5000/api
Production: [Your production URL]/api
```

### Authentication Endpoints

#### POST /auth/register
Create new user account
```javascript
Request:
{
  name: String,
  email: String,
  password: String,
  phone: String (optional)
}

Response (201):
{
  _id: String,
  name: String,
  email: String,
  phone: String,
  role: 'customer',
  token: JWT
}

Error (400):
{ message: 'User already exists' | validation errors }
```

#### POST /auth/login
Authenticate user with credentials
```javascript
Request:
{
  email: String,
  password: String
}

Response (200):
{
  _id: String,
  name: String,
  email: String,
  role: String,
  token: JWT
}

Error (401):
{ message: 'Invalid credentials' }
```

#### GET /auth/profile
Fetch current user profile (Protected)
```javascript
Headers:
{ Authorization: 'Bearer {token}' }

Response (200):
{
  _id: String,
  name: String,
  email: String,
  phone: String,
  role: String
}

Error (401):
{ message: 'Not authorized, token failed' | 'Not authorized, no token' }
```

### Booking Endpoints

#### POST /bookings
Create new booking (Protected: customer)
```javascript
Request:
{
  package: ObjectId (optional),
  vehicle: ObjectId (optional),
  bookingDate: Date,
  endDate: Date,
  destination: String,
  numberOfPeople: Number,
  pickupLocation: String,
  specialRequests: String
}

Response (201):
{ Booking object with status: 'pending' }
```

#### GET /bookings
Get all bookings (Protected: admin/staff) or user's bookings (customer)
```javascript
Response (200):
[ { Booking object }, ... ]
```

#### GET /bookings/:id
Get single booking details (Protected)
```javascript
Response (200):
{ Booking object with populated user, package, vehicle }
```

#### PUT /bookings/:id
Update booking (Protected: customer for pending, admin/staff for all)
```javascript
Request:
{
  // Any updatable field except status for customers
  bookingDate: Date,
  numberOfPeople: Number,
  // ...
}

Response (200):
{ Updated Booking object }
```

#### PATCH /bookings/:id/status
Update booking status (Protected: admin/staff only)
```javascript
Request:
{ status: 'confirmed' | 'cancelled' | 'completed' }

Response (200):
{ Updated Booking object }
```

#### DELETE /bookings/:id
Soft delete (cancel) booking (Protected: admin/staff)
```javascript
Response (200):
{ message: 'Booking cancelled successfully' }
```

### Package Endpoints

#### GET /packages
List all packages (Public)
```javascript
Response (200):
[ { Package object }, ... ]
```

#### GET /packages/:id
Get single package (Public)
```javascript
Response (200):
{ Package object }
```

### Vehicle Endpoints

#### GET /vehicles
List all available vehicles (Public)
```javascript
Response (200):
[ { Vehicle object }, ... ]
```

#### GET /vehicles/:id
Get single vehicle (Public)
```javascript
Response (200):
{ Vehicle object }
```

### Health Check

#### GET /health
Health check endpoint
```javascript
Response (200):
{ status: 'ok' }
```

---

## 🧭 Frontend Routes & Navigation

### Route Structure
```
/
├── / (Welcome/Landing Page)
├── /signin (Sign In Form)
├── /signup (Sign Up Form)
│
├── /customer (Protected: role 'customer')
│   ├── /customer/bookings (MyBookings Component - default)
│   ├── /customer/plans (Plans Component)
│   └── /customer/profile (Under Development)
│
└── /admin (Protected: roles 'admin', 'staff')
    ├── /admin/dashboard (Dashboard Component - default)
    ├── /admin/bookings (BookingsManagement Component)
    ├── /admin/users (Users Management Component)
    ├── /admin/vehicles (Vehicles Management Component)
    ├── /admin/settings (Under Development)
    └── /admin/reports (Under Development)
```

### Layout Hierarchy
```
App (BrowserRouter + AuthProvider)
├── Routes
│   ├── Welcome / SignIn / SignUp (No Layout)
│   ├── CustomerLayout
│   │   ├── Header
│   │   ├── Navigation
│   │   ├── Outlet (Page Content)
│   │   └── Footer
│   └── AdminLayout
│       ├── Sidebar
│       ├── Header
│       ├── Outlet (Page Content)
│       └── (Footer)
└── Toaster (Toast Notifications)
```

---

## 🔐 Authentication & Authorization

### Authentication Flow

#### Sign Up
```
User fills form → Validate → POST /auth/register
  → Password hashed (bcryptjs) → User created
  → JWT token generated → Stored in localStorage
  → Redirect to /customer/bookings
  → Toast: "Registered successfully"
```

#### Sign In
```
User enters credentials → POST /auth/login
  → Password verified → JWT token generated
  → Stored in localStorage
  → Redirect to /admin (if admin/staff) or /customer/bookings
  → Toast: "Logged in successfully"
```

#### Protected Routes
```
Access /customer or /admin
  → Check localStorage.token
  → If token exists: Fetch /auth/profile
  → If profile successful: Set user state → Allow access
  → If profile fails: Clear token → Redirect to /signin
```

### Authorization Levels

#### Customer Role
- View own bookings
- Create bookings
- Edit pending bookings
- Cancel pending/confirmed bookings
- View available packages & vehicles

#### Staff Role
- View all bookings
- Update booking status
- Cancel bookings
- Access admin dashboard
- Access users & vehicles management

#### Admin Role
- Full access to all features
- Manage all bookings
- Manage users (future)
- Manage vehicles (future)
- System settings (future)

### Token Management
```javascript
// Generation (Backend)
JWT.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })

// Storage (Frontend)
localStorage.setItem('token', token)

// Transmission (Frontend)
API interceptor: req.headers.Authorization = `Bearer ${token}`

// Verification (Backend)
JWT.verify(token, process.env.JWT_SECRET)
```

---

## 🔄 Development Workflows

### Feature Development Workflow
```
1. Plan Feature
   ├── Define requirements
   ├── Design UI mockup (if frontend)
   └── Plan API endpoints (if backend)

2. Backend Development
   ├── Create/update Model schema
   ├── Create Controller with logic
   ├── Create Routes with middleware
   ├── Test with Postman/Thunder Client
   └── Verify error handling

3. Frontend Development
   ├── Create Component structure
   ├── Integrate API service
   ├── Add form validation
   ├── Implement loading states
   ├── Add error handling & toasts
   └── Style with Tailwind + design system

4. Testing
   ├── Manual testing
   ├── Cross-browser testing
   ├── Responsive design testing
   └── Security review

5. Deployment
   ├── Backend: Deploy to hosting
   ├── Frontend: Build & deploy
   └── Environment variables setup
```

### Bug Fixing Workflow
```
1. Identify & Reproduce
   ├── Get error details
   ├── Reproduce in dev environment
   └── Note environment/browser

2. Investigate
   ├── Check browser console
   ├── Check server logs
   ├── Check network requests (DevTools)
   └── Review recent changes

3. Implement Fix
   ├── Locate source code
   ├── Make minimal change
   ├── Test locally
   └── Commit with message: "Fix: description"

4. Verify
   ├── Test in multiple browsers
   ├── Check responsive design
   └── Verify no regressions
```

### Code Review Checklist
- [ ] Code follows project style guide
- [ ] All functions have clear purposes
- [ ] Error handling is comprehensive
- [ ] API calls use correct endpoints
- [ ] UI matches design system
- [ ] No console errors/warnings
- [ ] Responsive design verified
- [ ] Security best practices followed
- [ ] Comments added for complex logic
- [ ] No hardcoded values

---

## 🧩 Component System

### Reusable UI Components

#### Button Component
```javascript
<Button
  variant="primary" | "secondary" | "outline" | "danger"
  size="sm" | "md" | "lg"
  isLoading={boolean}
  disabled={boolean}
  onClick={handler}
  className="additional classes"
>
  Button Text
</Button>
```

#### Card Component
```javascript
<Card
  padding={true} // default: applies p-6
  className="additional classes"
>
  Card content
</Card>
```

#### Input Component
```javascript
<Input
  type="text" | "email" | "password" | "date" | etc.
  placeholder="text"
  value={state}
  onChange={handler}
  disabled={boolean}
  className="additional classes"
  {...props}
/>
```

#### Table Component
```javascript
<Table
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    // ...
  ]}
  data={[
    { id: 1, name: 'John', email: 'john@example.com' },
    // ...
  ]}
  onRowClick={handler}
/>
```

### Page Components Structure
```javascript
// Standard page component pattern
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function FeaturePage() {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/endpoint');
      setData(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error loading data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Content */}
    </div>
  );
}
```

---

## ⚠️ Error Handling Strategy

### Backend Error Handling
```javascript
// Centralized error middleware
app.use(errorHandler) // catches all errors and returns standardized response

// Standard error response
{
  message: String,
  status: Number,
  error: Object (development only)
}

// Custom error handling in controllers
try {
  // operation
  res.status(200).json({ data })
} catch (error) {
  res.status(400).json({ message: error.message })
}
```

### Frontend Error Handling
```javascript
// API call error handling
try {
  const { data } = await API.post('/endpoint', payload)
  setData(data)
  toast.success('Success message')
} catch (error) {
  const errorMsg = error.response?.data?.message || 'Error occurred'
  toast.error(errorMsg)
  console.error(error)
}

// Form validation errors
if (!email.includes('@')) {
  toast.error('Invalid email format')
  return false
}
```

### Toast Notification System
```javascript
import toast from 'react-hot-toast'

// Success
toast.success('Operation successful')

// Error
toast.error('Operation failed')

// Custom
toast('Custom message', {
  icon: '👏',
  duration: 5000
})

// Configured globally with 3500ms duration
```

---

## 🔒 Security & Best Practices

### Authentication Security
- ✅ Passwords hashed with bcryptjs (salt: 10)
- ✅ JWT tokens with 30-day expiration
- ✅ Tokens stored securely in localStorage
- ✅ Bearer token sent in Authorization header
- ✅ Protected routes with role verification
- ✅ CORS enabled only from allowed origins

### API Security
- ✅ All sensitive endpoints require authentication
- ✅ Role-based authorization checks
- ✅ Input validation on backend
- ✅ Error messages don't expose internal details
- ✅ No sensitive data in logs
- ⏳ Rate limiting (future implementation)

### Frontend Security
- ✅ Protected routes prevent unauthorized access
- ✅ Tokens cleared on logout
- ✅ XSS prevention through React escaping
- ✅ CSRF tokens (future implementation)
- ⏳ Content Security Policy (future)

### Database Security
- ✅ MongoDB connection with credentials
- ✅ Environment variables for secrets
- ✅ Mongoose schema validation
- ✅ Indexes on frequently queried fields
- ⏳ Encryption for sensitive fields (future)

### Best Practices
1. **Environment Variables**: Use `.env` for all secrets
2. **Validation**: Validate input on both frontend and backend
3. **Error Handling**: Never expose stack traces to frontend
4. **Logging**: Log errors for debugging, not sensitive data
5. **Comments**: Document security-critical logic
6. **Updates**: Keep dependencies updated
7. **Testing**: Test authentication and authorization flows

---

## 🚀 Development Environment Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn
- Git
- VS Code (recommended)

### Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
touch .env

# Add to .env:
PORT=5000
MONGO_URI=mongodb://localhost:27017/yatara
JWT_SECRET=your_super_secret_key_here

# Start development server
npm run dev

# Server running on http://localhost:5000
```

### Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env.local file (optional)
touch .env.local

# Add to .env.local:
VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev

# App running on http://localhost:5173
```

### Available Commands

**Backend:**
```bash
npm start       # Run production server
npm run dev     # Run with hot reload (nodemon)
```

**Frontend:**
```bash
npm run dev     # Start dev server
npm run build   # Build for production
npm run preview # Preview production build
npm run lint    # Run ESLint
```

---

## 🎯 Future Enhancements

### Phase 2 Features
- [ ] Email verification for sign up
- [ ] Password reset functionality
- [ ] User profile management
- [ ] Advanced booking search & filters
- [ ] Booking history & analytics
- [ ] Review & rating system
- [ ] Payment integration
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Admin reports & analytics

### Phase 3 Features
- [ ] Multi-language support (Sinhala, Tamil, English)
- [ ] Real-time notifications (WebSocket)
- [ ] Booking calendar view
- [ ] Custom package creation
- [ ] Advanced admin dashboard
- [ ] User activity logs
- [ ] Export functionality (PDF, Excel)
- [ ] Mobile app version (React Native)

### Technical Improvements
- [ ] Automated testing (Jest, React Testing Library)
- [ ] API rate limiting
- [ ] Caching strategy (Redis)
- [ ] CDN for static assets
- [ ] Database optimization & indexing
- [ ] API versioning
- [ ] GraphQL migration (optional)
- [ ] Microservices architecture (if scaling needed)

### Security Enhancements
- [ ] Two-factor authentication (2FA)
- [ ] OAuth 2.0 social login
- [ ] HTTPS/SSL certificates
- [ ] Data encryption at rest
- [ ] Regular security audits
- [ ] DDoS protection

---

## 📞 Support & Resources

### Documentation
- Project README: [README.md](./README.md)
- API Documentation: [Backend API Endpoints](#api-architecture--endpoints)
- Component Library: [Component System](#component-system)

### Useful Links
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Router Documentation](https://reactrouter.com/)

### Common Issues & Solutions

**Issue: "Cannot find module" error**
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Issue: CORS errors**
```javascript
// Solution: Check CORS middleware in server.js
app.use(cors()); // Should be early in middleware stack
```

**Issue: Token expired**
```javascript
// Solution: User needs to login again
// Token stored in localStorage is automatically sent with requests
```

---

## 📝 Notes & Important Points

1. **Naming Conventions**
   - Files: camelCase (except components: PascalCase)
   - Variables: camelCase
   - Constants: UPPER_SNAKE_CASE
   - CSS Classes: kebab-case

2. **Git Workflow**
   - Create feature branches: `git checkout -b feature/feature-name`
   - Commit with clear messages: `git commit -m "feat: add feature"`
   - Use conventional commits (feat:, fix:, chore:, etc.)

3. **Performance Considerations**
   - Use React.memo for expensive components
   - Implement pagination for large lists
   - Lazy load routes with React.lazy()
   - Optimize images and assets
   - Use useCallback for event handlers

4. **Testing Checklist Before Deployment**
   - Login/logout functionality
   - Create booking flow
   - Update booking status
   - Error handling (network, validation)
   - Responsive design (mobile, tablet, desktop)
   - Cross-browser compatibility
   - Performance testing

---

**Last Updated:** April 30, 2026  
**Project Lead:** Development Team  
**Version:** 1.0

---

## 🎓 Quick Start Commands

```bash
# Terminal 1: Start Backend
cd backend
npm install
npm run dev

# Terminal 2: Start Frontend
cd frontend
npm install
npm run dev

# Access:
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
# API: http://localhost:5000/api
```

---

*This master prompt serves as the single source of truth for Yatara project development. Update this document as the project evolves.*
