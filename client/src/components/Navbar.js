import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaUser } from 'react-icons/fa';

function Navbar() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const navigate = useNavigate();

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
        <div className="flex gap-6">
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/education">Learn</Link>
          <Link to="/donations">Donate</Link>
          {user ? (
            <>
              {user.role === 'farmer' && <Link to="/farmer-dashboard">Dashboard</Link>}
              {user.role === 'consumer' && <Link to="/consumer-dashboard">Dashboard</Link>}
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <button onClick={handleLogout} className="flex items-center gap-2">
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
