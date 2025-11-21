import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * PrivateRoute wrapper
 * Usage:
 * <PrivateRoute>...protected element...</PrivateRoute>
 * or role-based:
 * <PrivateRoute role="farmer">...protected element...</PrivateRoute>
 */
export default function PrivateRoute({ children, role, roles }) {
  const location = useLocation();
  const token = localStorage.getItem('token');
  
  if (!token) {
    // Preserve the intended destination when redirecting to login
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  try {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const allowedRoles = roles || (role ? [role] : null);

    if (allowedRoles) {
      if (!user || !allowedRoles.includes(user.role)) {
        // Optionally redirect to a 403 page; for now force re-auth with intended path
        return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
      }
    }
  } catch (e) {
    // If user parse fails, force re-login
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return children;
}
