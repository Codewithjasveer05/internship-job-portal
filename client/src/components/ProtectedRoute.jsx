import { Navigate } from 'react-router-dom';

// Only allows access if admin token exists
export default function ProtectedRoute({ children }) {
  return localStorage.getItem('adminToken') ? children : <Navigate to="/admin/login" replace />;
}