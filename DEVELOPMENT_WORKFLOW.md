# YATARA - Development Workflow & API Integration Guide

## 📋 Quick Reference

### Start Development
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm run dev

# Access
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000/api
```

---

## 🔄 Development Workflow Process

### 1. Feature Planning Phase

**Before Writing Code:**
```
Requirements Definition
├── Feature scope
├── User stories
├── Acceptance criteria
├── Required API changes
└── Design mockups

Technical Design
├── Backend endpoints needed
├── Frontend components needed
├── Database schema changes
├── State management requirements
└── Error scenarios
```

**Checklist:**
- [ ] Feature documented in issue/ticket
- [ ] Acceptance criteria defined
- [ ] API contracts drafted
- [ ] Design mockups reviewed
- [ ] Dependencies identified

---

### 2. Backend Development Workflow

#### Step 1: Database Schema
```javascript
// models/NewModel.js
const schema = mongoose.Schema({
  // Define fields
  name: { type: String, required: true },
  // Add indexes for frequently queried fields
}, { timestamps: true });

// Add methods/hooks if needed
schema.pre('save', async function(next) {
  // Pre-save hooks
  next();
});

module.exports = mongoose.model('NewModel', schema);
```

#### Step 2: Controller Logic
```javascript
// controllers/newController.js
exports.getData = async (req, res) => {
  try {
    // Validate input
    if (!req.params.id) {
      return res.status(400).json({ message: 'ID required' });
    }

    // Database operation
    const data = await Model.findById(req.params.id);
    
    if (!data) {
      return res.status(404).json({ message: 'Not found' });
    }

    // Return success
    res.status(200).json(data);
  } catch (error) {
    // Error handling passed to middleware
    res.status(500).json({ message: error.message });
  }
};
```

#### Step 3: Routes & Middleware
```javascript
// routes/newRoutes.js
const router = require('express').Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getData, createData, updateData, deleteData } = require('../controllers/newController');

// Public endpoints
router.get('/', getData);

// Protected endpoints
router.post('/', protect, createData);
router.put('/:id', protect, authorize('admin', 'staff'), updateData);
router.delete('/:id', protect, authorize('admin'), deleteData);

module.exports = router;
```

#### Step 4: Register Routes
```javascript
// server.js
app.use('/api/new', require('./routes/newRoutes'));
```

#### Step 5: Test API Endpoints
```bash
# Using Thunder Client, Postman, or curl

# Test GET
curl http://localhost:5000/api/new

# Test POST with auth
curl -X POST http://localhost:5000/api/new \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "Test"}'
```

---

### 3. Frontend Development Workflow

#### Step 1: Create Service/API Functions
```javascript
// services/api.js or new file
// Add to existing API instance

export const getNewData = () => API.get('/new');
export const createNewData = (data) => API.post('/new', data);
export const updateNewData = (id, data) => API.put(`/new/${id}`, data);
export const deleteNewData = (id) => API.delete(`/new/${id}`);
```

#### Step 2: Create Component Structure
```jsx
// pages/NewPage.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function NewPage() {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data: response } = await API.get('/new');
      setData(response);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading data';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (newData) => {
    try {
      const { data: created } = await API.post('/new', newData);
      setData([...data, created]);
      toast.success('Created successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Creation failed');
    }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      const { data: updated } = await API.put(`/new/${id}`, updatedData);
      setData(data.map(item => item._id === id ? updated : item));
      toast.success('Updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await API.delete(`/new/${id}`);
      setData(data.filter(item => item._id !== id));
      toast.success('Deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Deletion failed');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">New Feature</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map(item => (
          <Card key={item._id}>
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-sm text-[#E6F4F1]/70">{item.description}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => handleUpdate(item._id, {})}>
                Edit
              </Button>
              <Button size="sm" variant="danger" onClick={() => handleDelete(item._id)}>
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

#### Step 3: Add Route
```jsx
// App.jsx
<Route path="/new" element={
  <ProtectedRoute allowedRoles={['customer']}>
    <CustomerLayout>
      <NewPage />
    </CustomerLayout>
  </ProtectedRoute>
} />
```

#### Step 4: Test Component
- Load page in browser
- Check console for errors
- Test all interactions
- Verify data displays correctly

---

### 4. Integration Testing

#### Checklist
- [ ] Backend API tested independently
- [ ] Frontend connects to correct endpoint
- [ ] Authentication/authorization working
- [ ] Error messages displayed
- [ ] Loading states shown
- [ ] Success feedback provided
- [ ] No console errors
- [ ] Responsive design works

#### Common Issues & Solutions

**Issue: API returns 401 (Unauthorized)**
```
Problem: Token not sent or expired
Solution: 
- Check localStorage has token
- Verify token in DevTools Network tab
- Clear localStorage and login again
```

**Issue: CORS error**
```
Problem: Backend not configured for frontend origin
Solution:
- Check server.js has app.use(cors())
- Verify VITE_API_URL matches backend URL
```

**Issue: Data not displaying**
```
Problem: Response format doesn't match component
Solution:
- Log API response in browser console
- Check field names match expectations
- Verify data structure in backend response
```

---

## 📡 API Integration Patterns

### Standard GET Request Pattern
```javascript
// Fetch single item
const fetchItem = async (id) => {
  try {
    const { data } = await API.get(`/endpoint/${id}`);
    setItem(data);
  } catch (error) {
    toast.error(error.response?.data?.message || 'Failed to fetch');
  }
};

// Fetch list with filters
const fetchList = async (filters) => {
  try {
    const { data } = await API.get('/endpoint', { params: filters });
    setList(data);
  } catch (error) {
    toast.error('Failed to fetch list');
  }
};
```

### Standard POST Request Pattern
```javascript
const createItem = async (formData) => {
  try {
    setLoading(true);
    const { data } = await API.post('/endpoint', formData);
    // Update state
    setList([...list, data]);
    // Reset form
    setFormData({});
    // Feedback
    toast.success('Created successfully');
    return true;
  } catch (error) {
    const message = error.response?.data?.message || 'Creation failed';
    toast.error(message);
    // Store error for display
    setFormError(message);
    return false;
  } finally {
    setLoading(false);
  }
};
```

### Standard PUT Request Pattern
```javascript
const updateItem = async (id, updates) => {
  try {
    setLoading(true);
    const { data } = await API.put(`/endpoint/${id}`, updates);
    // Update list
    setList(list.map(item => item._id === id ? data : item));
    toast.success('Updated successfully');
  } catch (error) {
    toast.error(error.response?.data?.message || 'Update failed');
  } finally {
    setLoading(false);
  }
};
```

### Standard DELETE Request Pattern
```javascript
const deleteItem = async (id) => {
  // Confirm action
  if (!window.confirm('Are you sure?')) return;

  try {
    setLoading(true);
    await API.delete(`/endpoint/${id}`);
    // Remove from list
    setList(list.filter(item => item._id !== id));
    toast.success('Deleted successfully');
  } catch (error) {
    toast.error(error.response?.data?.message || 'Deletion failed');
  } finally {
    setLoading(false);
  }
};
```

---

## 🔑 Authentication Workflow

### Login Flow
```
User enters credentials
        ↓
Form validation (email format, password length)
        ↓
POST /auth/login with email & password
        ↓
Backend validates credentials
        ↓
JWT token generated (30-day expiration)
        ↓
Token stored in localStorage
        ↓
User object set in context
        ↓
Redirect to dashboard/home
        ↓
Toast: "Logged in successfully"
```

### Protected API Request Flow
```
User makes API request
        ↓
API interceptor reads token from localStorage
        ↓
Token added to Authorization header: Bearer {token}
        ↓
Request sent to backend
        ↓
Backend middleware verifies token
        ↓
User object attached to request
        ↓
Route handler executes
        ↓
Response returned
```

### Logout Flow
```
User clicks logout
        ↓
localStorage.removeItem('token')
        ↓
User state set to null
        ↓
Redirect to /signin
        ↓
Toast: "Logged out"
        ↓
All subsequent API calls will fail (no token)
```

---

## 🛡️ Security Best Practices

### Frontend Security
```javascript
// DO: Validate input before sending
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePassword = (pwd) => pwd.length >= 6;

// DON'T: Trust unvalidated user input
// data.push(userInput) // WRONG

// DO: Sanitize error messages
const message = error.response?.data?.message || 'An error occurred';

// DON'T: Log sensitive data
// console.log(token) // WRONG

// DO: Handle token securely
localStorage.setItem('token', token); // Stored
// Token sent via API interceptor (automatic)

// DON'T: Put sensitive data in URLs
// /api/users?password=secret // WRONG
```

### Backend Security
```javascript
// DO: Verify authentication
router.put('/:id', protect, authorize('admin'), updateItem);

// DON'T: Skip authorization
// router.delete('/:id', deleteItem); // WRONG

// DO: Validate input on backend
if (!req.body.email || !req.body.password) {
  return res.status(400).json({ message: 'Missing fields' });
}

// DON'T: Return sensitive data
// return user with password // WRONG
user.password = undefined; // Remove before sending

// DO: Hash passwords
user.password = await bcrypt.hash(password, 10);

// DON'T: Store plain text passwords
// user.password = password; // WRONG

// DO: Use environment variables
const secret = process.env.JWT_SECRET;

// DON'T: Hardcode secrets
// const secret = 'my-secret'; // WRONG
```

---

## 📝 Code Review Checklist

Before submitting code for review:

### Backend Code
- [ ] All endpoints have proper authentication checks
- [ ] Input validation on every endpoint
- [ ] Error handling with meaningful messages
- [ ] No console.log() left in production code
- [ ] No hardcoded values (use .env)
- [ ] Passwords are hashed (bcryptjs)
- [ ] Timestamps added to models
- [ ] Database indexes on frequently queried fields
- [ ] Comments on complex logic
- [ ] Follows existing code style

### Frontend Code
- [ ] Components are reusable and composable
- [ ] Props are properly validated
- [ ] State management is clear
- [ ] API calls handled with try/catch
- [ ] Loading states implemented
- [ ] Error states with user feedback
- [ ] Design system colors/components used
- [ ] Responsive design verified
- [ ] No console errors/warnings
- [ ] Follows existing code style

### General
- [ ] Git commit message is descriptive
- [ ] No commented-out code
- [ ] No console.log() debugging left
- [ ] Tests pass (if applicable)
- [ ] Code is readable and maintainable

---

## 🐛 Debugging Workflow

### Frontend Debugging

**Step 1: Check Browser Console**
```
Press F12 → Console tab
Look for:
- JavaScript errors (red)
- Warnings (yellow)
- API response details
```

**Step 2: Check Network Requests**
```
Press F12 → Network tab
Filter by Fetch/XHR
Click request to see:
- Request headers (Authorization token)
- Request body (data sent)
- Response body (API response)
- Status code (200, 401, 500, etc)
```

**Step 3: Check Application/Storage**
```
Press F12 → Application/Storage tab
Look for:
- localStorage.token
- Session data
- Cookies
```

**Step 4: Use React DevTools**
```
Install React DevTools browser extension
Inspect component:
- Props values
- State values
- Context values
```

**Step 5: Add Debugging Logs**
```javascript
// Temporary debug logs
console.log('API response:', data);
console.log('User state:', user);
console.log('Form values:', formData);

// Remove after debugging
```

### Backend Debugging

**Step 1: Check Server Console**
```
Where nodemon/node is running
Look for:
- Error messages
- MongoDB connection logs
- Request logs
```

**Step 2: Test with Postman/Thunder Client**
```
Create request
Send with proper headers
Check response:
- Status code
- Headers
- Body
```

**Step 3: Check MongoDB Data**
```
Use MongoDB Compass or Atlas UI
Verify:
- Collections exist
- Data saved correctly
- Correct structure
```

**Step 4: Add Console Logs**
```javascript
console.log('Request user:', req.user);
console.log('Request body:', req.body);
console.log('Database result:', result);
```

### Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| 401 Unauthorized | No/invalid token | Login again, check token |
| 403 Forbidden | Insufficient role | Check user role, verify route protection |
| 400 Bad Request | Missing/invalid data | Check request payload, validate input |
| 404 Not Found | Resource doesn't exist | Verify ID, check database |
| 500 Server Error | Backend crash | Check server console, fix code |
| CORS Error | Origin not allowed | Check server.js cors() setup |
| TypeError: Cannot read property | Null/undefined access | Add null checks, defensive coding |

---

## 📊 Testing Strategy

### Manual Testing Checklist

**Authentication**
- [ ] Register new account
- [ ] Login with credentials
- [ ] Logout clears token
- [ ] Protected routes blocked without login
- [ ] Role-based access working

**Data Operations**
- [ ] Create new item
- [ ] Read/view items
- [ ] Update existing item
- [ ] Delete item
- [ ] Pagination/filtering working

**UI/UX**
- [ ] Mobile responsive (< 768px)
- [ ] Tablet responsive (768px-1024px)
- [ ] Desktop responsive (> 1024px)
- [ ] Forms validate input
- [ ] Success/error messages display
- [ ] Loading states show
- [ ] No broken links

**Edge Cases**
- [ ] Empty data states
- [ ] Network error handling
- [ ] Very long text handling
- [ ] Special characters in input
- [ ] Rapid clicking buttons
- [ ] Session timeout

---

## 🚀 Deployment Checklist

### Before Going Live

**Backend**
- [ ] Environment variables set on production
- [ ] Database backed up
- [ ] HTTPS enabled
- [ ] Error logging configured
- [ ] Rate limiting implemented
- [ ] Security headers set

**Frontend**
- [ ] Production build tested
- [ ] API URL points to production
- [ ] Environment variables updated
- [ ] Asset caching configured
- [ ] Bundle size optimized
- [ ] SEO metadata updated

**General**
- [ ] README updated
- [ ] Documentation current
- [ ] Team notified
- [ ] Rollback plan prepared

---

## 📚 Resources & References

### Documentation
- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Database GUI
- [VS Code](https://code.visualstudio.com/) - Code editor

### Learning
- [JWT Tutorial](https://jwt.io/introduction)
- [REST API Best Practices](https://restfulapi.net/)
- [React Hooks Guide](https://react.dev/reference/react)

---

**Last Updated:** April 30, 2026  
**Version:** 1.0

This workflow guide ensures consistent, quality development across the Yatara project.
