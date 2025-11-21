import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaSignOutAlt, FaUser, FaShoppingBag } from 'react-icons/fa';

function Navbar() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
  const navigate = useNavigate();
  const location = useLocation();

  // Update user state when localStorage changes (e.g., after login)
  useEffect(() => {
    const handleStorageChange = () => {
      setUser(JSON.parse(localStorage.getItem('user') || 'null'));
    };
    
    // Listen for storage events (from other tabs)
    window.addEventListener('storage', handleStorageChange);
    
    // Also check on route changes
    handleStorageChange();
    
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-green-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Krishi Vridhi</Link>
        <div className="flex gap-6 items-center">
          <Link to="/marketplace" className="hover:text-green-200 transition">Marketplace</Link>
          {user && (
            <>
              <Link to="/education" className="hover:text-green-200 transition">Learn</Link>
              <Link to="/donations" className="hover:text-green-200 transition">Donate</Link>
            </>
          )}
          {user ? (
            <>
              {user.role === 'farmer' && <Link to="/farmer-dashboard" className="hover:text-green-200 transition">Dashboard</Link>}
              {user.role === 'consumer' && (
                <>
                  <Link to="/consumer-dashboard" className="hover:text-green-200 transition flex items-center gap-1">
                    <FaShoppingBag /> Cart
                  </Link>
                  <Link to="/consumer-dashboard" className="hover:text-green-200 transition">Dashboard</Link>
                </>
              )}
              {user.role === 'admin' && <Link to="/admin" className="hover:text-green-200 transition">Admin</Link>}
              <button onClick={handleLogout} className="flex items-center gap-2 hover:text-green-200 transition">
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-green-200 transition">Login</Link>
              <Link to="/register" className="hover:text-green-200 transition">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
