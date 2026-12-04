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
        theme="dark"
        position="top-right"
        richColors
        closeButton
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
