import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRole }) => {
  const token = localStorage.getItem('access_token');
  const rawRole = localStorage.getItem('user_role');
  const role = rawRole ? rawRole.toLowerCase() : '';

  if (!token || token === 'undefined' || token === 'null') {
    localStorage.removeItem('access_token');
    return <Navigate to="/login" replace />;
  }

  if (!role || role === 'undefined' || role === 'null') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole.toLowerCase()) {
    if (role === 'hrd') {
      return <Navigate to="/hrd/dashboard" replace />;
    }
    if (role === 'karyawan') {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
