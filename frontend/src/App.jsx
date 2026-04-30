
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Welcome from './pages/Welcome';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import CustomerLayout from './components/layout/CustomerLayout';
import AdminLayout from './components/layout/AdminLayout';
import StaffLayout from './components/layout/StaffLayout';
import MyBookings from './pages/Customer/MyBookings';
import Plans from './pages/Customer/Plans';
import Profile from './pages/Customer/Profile';
import Dashboard from './pages/Admin/Dashboard';
import BookingsManagement from './pages/Admin/BookingsManagement';
import Users from './pages/Admin/Users';
import Packages from './pages/Admin/Packages';
import Vehicles from './pages/Admin/Vehicles';
import StaffDashboard from './pages/Staff/Dashboard';
import StaffBookings from './pages/Staff/Bookings';
import Customers from './pages/Staff/Customers';
import StaffPackages from './pages/Staff/Packages';
import StaffVehicles from './pages/Staff/Vehicles';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: { borderRadius: '12px' },
          }}
        />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          <Route
            path="/customer"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="bookings" replace />} />
            <Route path="bookings" element={<MyBookings />} />
            <Route path="plans" element={<Plans />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="bookings" element={<BookingsManagement />} />
            <Route path="packages" element={<Packages />} />
            <Route path="vehicles" element={<Vehicles />} />
            <Route path="users" element={<Users />} />
          </Route>

          <Route
            path="/staff"
            element={
              <ProtectedRoute allowedRoles={['staff']}>
                <StaffLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<StaffDashboard />} />
            <Route path="bookings" element={<StaffBookings />} />
            <Route path="profile" element={<Profile />} />
            <Route path="customers" element={<Customers />} />
            <Route path="packages" element={<StaffPackages />} />
            <Route path="vehicles" element={<StaffVehicles />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;