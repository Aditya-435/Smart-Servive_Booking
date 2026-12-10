import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FullPageLoader from '../ui/FullPageLoader';
export default function ProtectedRoute({
  roles
}) {
  const {
    user,
    loading
  } = useAuth();
  const location = useLocation();
  if (loading) return <FullPageLoader label="Checking your session" />;
  if (!user) {
    return <Navigate to="/login" replace state={{
      from: location
    }} />;
  }
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/'} replace />;
  }
  return <Outlet />;
}
