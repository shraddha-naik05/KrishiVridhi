import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import ConsumerDashboard from './pages/ConsumerDashboard';
import ProductMarketplace from './pages/ProductMarketplace';
import EducationalPortal from './pages/EducationalPortal';
import DonationHub from './pages/DonationHub';
import AdminPanel from './pages/AdminPanel';
import Cart from './pages/Cart';
import PrivateRoute from './components/PrivateRoute'; // added

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/farmer-dashboard"
          element={
            <PrivateRoute role="farmer">
              <FarmerDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/consumer-dashboard"
          element={
            <PrivateRoute role="consumer">
              <ConsumerDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute role="consumer">
              <Cart />
            </PrivateRoute>
          }
        />

        <Route path="/marketplace" element={<ProductMarketplace />} />

        <Route
          path="/admin"
          element={
            <PrivateRoute role="admin">
              <AdminPanel />
            </PrivateRoute>
          }
        />

        {/* Protected module pages */}
        <Route
          path="/education"
          element={
            <PrivateRoute roles={['student', 'admin']}>
              <EducationalPortal />
            </PrivateRoute>
          }
        />
        <Route
          path="/donations"
          element={
            <PrivateRoute roles={['farmer', 'consumer', 'admin']}>
              <DonationHub />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
