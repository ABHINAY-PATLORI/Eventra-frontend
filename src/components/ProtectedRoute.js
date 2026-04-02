import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';
import { PageLoader } from './common/Loader';

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { loading, isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (loading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />;
  if (requiredRole && !requiredRole.includes(user?.role)) return <Navigate to={ROUTES.HOME} replace />;
  return children;
};

export default ProtectedRoute;
