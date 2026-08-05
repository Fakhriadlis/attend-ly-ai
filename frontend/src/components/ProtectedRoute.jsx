
import { Navigate, Outlet } from 'react-router-dom' 
const ProtectedRoute = ({ allowedRole }) =>{
    const token = localStorage.getItem('access_token')
    const role = localStorage.getItem('user_role')

    if(!token) {
        return <Navigate to="/login" replace />
    }

    if(allowedRole && role !== allowedRole){
        return <Navigate to={role === 'hrd' ? '/hrd/dashboard' : '/dashboard'} replace />;
    }
    
    return <Outlet />
}

export default ProtectedRoute