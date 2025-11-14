import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * PrivateRoute wrapper
 * Usage:
 * <PrivateRoute>...protected element...</PrivateRoute>
 * or role-based:
 * <PrivateRoute role="farmer">...protected element...</PrivateRoute>
 */
export default function PrivateRoute({ children, role }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (role) {
      if (!user || user.role !== role) {
        // Optionally you could redirect to a 403 page; for now send to /login
        return <Navigate to="/login" replace />;
      }
    }
  } catch (e) {
    // If user parse fails, force re-login
    return <Navigate to="/login" replace />;
  }

  return children;
}
