import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import KaryawanDashboard from './pages/KaryawanDashboard';
import HrdDashboard from './pages/HrdDahsboard';
import UserProfile from './pages/UserProfile';
import EmployeeListPage from './pages/EmployeeListPage';
import PermitListPage from './pages/PermitListPage';
import ForgotPassword from './pages/ForgotPassword';

function App() {
  return (
    <Router>
      <Toaster
        theme="light"
        position="top-right"
        closeButton
        toastOptions={{
          style: {
            borderRadius: '0px',
            border: '1px solid #0A0A0A',
            background: '#FFFFFF',
            color: '#0A0A0A',
            fontFamily: 'Geist, Inter, sans-serif',
          },
        }}
      />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute allowedRole="karyawan" />}>
          <Route path="/dashboard" element={<KaryawanDashboard />} />
        </Route>

        <Route path="/profile" element={<UserProfile />} />

        <Route element={<ProtectedRoute allowedRole="hrd" />}>
          <Route path="/hrd/dashboard" element={<HrdDashboard />} />
          <Route path="/hrd/employees" element={<EmployeeListPage />} />
          <Route path="/hrd/permits" element={<PermitListPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
