import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <div className="page-state">Loading session...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
