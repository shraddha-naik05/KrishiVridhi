import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { FaHandsHelping, FaLeaf, FaMapMarkerAlt, FaBox, FaSearch, FaPlus, FaCheckCircle, FaTimes } from 'react-icons/fa';

export default function DonationHub() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [claiming, setClaiming] = useState({});
  const user = JSON.parse(localStorage.getItem('user')) || {};
  
  const [donationForm, setDonationForm] = useState({
    productName: '',
    quantity: '',
    unit: 'kg',
    description: '',
    pickupLocation: '',
  });

  const getDonationImage = (donation) => {
    const query = encodeURIComponent(
      `${donation.productName || ''} donation food surplus`.trim()
    );
    return `https://source.unsplash.com/700x500/?${query || 'food%20donation'}`;
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/donations');
      setDonations(response.data || []);
      setError('');
    } catch (error) {
      setError('Failed to load donations. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDonation = async (e) => {
    e.preventDefault();
    if (user.role !== 'farmer') {
      setError('Only farmers can create donations');
      return;
    }

    try {
      setError('');
      await api.post('/donations', donationForm);
      setSuccess('Donation created successfully!');
      setShowCreateModal(false);
      setDonationForm({
        productName: '',
        quantity: '',
        unit: 'kg',
        description: '',
        pickupLocation: '',
      });
      fetchDonations();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create donation');
    }
  };

  const handleClaimDonation = async (donationId) => {
    if (user.role !== 'consumer') {
      setError('Only consumers can claim donations');
      return;
    }

    try {
      setClaiming({ ...claiming, [donationId]: true });
      setError('');
      await api.put(`/donations/${donationId}/claim`);
      setSuccess('Donation claimed successfully!');
      fetchDonations();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to claim donation');
    } finally {
      setClaiming({ ...claiming, [donationId]: false });
    }
  };

  const filtered = donations.filter(d => {
    const s = (d.productName + ' ' + (d.pickupLocation || '')).toLowerCase();
    return s.includes(searchTerm.toLowerCase()) && (filterStatus === 'all' || d.donationStatus === filterStatus);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      {/* Header */}
      <header className="hero-green text-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold">Donation Hub</h1>
          <p className="text-green-100">Reduce food wastage — donate surplus produce</p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        {/* Success/Error Messages */}
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg mb-6 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <FaCheckCircle />
              {success}
            </span>
            <button onClick={() => setSuccess('')} className="text-green-700 hover:text-green-900">
              <FaTimes />
            </button>
          </div>
        )}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">
              <FaTimes />
            </button>
          </div>
        )}

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow">
            Total Donations: <b>{donations.length}</b>
          </div>
          <div className="bg-white p-4 rounded shadow">
            Available: <b>{donations.filter(d => d.donationStatus === 'available').length}</b>
          </div>
          <div className="bg-white p-4 rounded shadow">
            Prevented Waste: <b>{donations.reduce((sum, d) => sum + (parseInt(d.quantity) || 0), 0)} {donations[0]?.unit || 'kg'}</b>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-white p-6 rounded shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <FaSearch className="absolute left-4 top-3 text-gray-400" />
              <input
                className="w-full pl-10 py-2 border rounded"
                placeholder="Search product or location..."
                value={searchTerm}
                onChange={e=>setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <select
                className="w-full border rounded px-3 py-2"
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
              >
                <option value="all">All</option>
                <option value="available">Available</option>
                <option value="assigned">Assigned</option>
                <option value="collected">Collected</option>
                <option value="distributed">Distributed</option>
              </select>
              {user.role === 'farmer' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700 transition"
                >
                  <FaPlus />
                  Create
                </button>
              )}
              <button
                onClick={fetchDonations}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Refresh
              </button>
            </div>
          </div>
        </section>

        {/* Donations Grid */}
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white p-12 rounded text-center">No donations found</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(d => (
              <div key={d._id} className="bg-white rounded-lg shadow overflow-hidden border border-green-100">
                <div
                  className="h-44 w-full"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.05)), url('${getDonationImage(
                      d
                    )}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="p-4">
                  <h3 className="text-lg font-bold">{d.productName}</h3>
                  <p className="text-sm text-gray-600">{d.description}</p>
                  <div className="mt-3 text-sm text-gray-700">
                    <div className="flex items-center gap-2"><FaBox /> <span>{d.quantity} {d.unit}</span></div>
                    <div className="flex items-center gap-2 mt-1"><FaMapMarkerAlt /> <span>{d.pickupLocation}</span></div>
                  </div>
                  <div className="mt-4">
                    {d.donationStatus === 'available' && user.role === 'consumer' ? (
                      <button
                        onClick={() => handleClaimDonation(d._id)}
                        disabled={claiming[d._id]}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-2 rounded transition"
                      >
                        {claiming[d._id] ? 'Claiming...' : 'Claim Donation'}
                      </button>
                    ) : (
                      <div className={`w-full py-2 rounded text-center text-sm font-semibold capitalize ${
                        d.donationStatus === 'available' ? 'bg-green-100 text-green-700' :
                        d.donationStatus === 'assigned' ? 'bg-yellow-100 text-yellow-700' :
                        d.donationStatus === 'distributed' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {d.donationStatus}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Donation Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Create Donation</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleCreateDonation} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={donationForm.productName}
                    onChange={(e) => setDonationForm({ ...donationForm, productName: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    placeholder="e.g., Organic Tomatoes"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={donationForm.quantity}
                      onChange={(e) => setDonationForm({ ...donationForm, quantity: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unit *</label>
                    <select
                      value={donationForm.unit}
                      onChange={(e) => setDonationForm({ ...donationForm, unit: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    >
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                      <option value="liters">Liters</option>
                      <option value="pieces">Pieces</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={donationForm.description}
                    onChange={(e) => setDonationForm({ ...donationForm, description: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    rows="3"
                    placeholder="Additional details about the donation..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Location *</label>
                  <input
                    type="text"
                    required
                    value={donationForm.pickupLocation}
                    onChange={(e) => setDonationForm({ ...donationForm, pickupLocation: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    placeholder="Address for pickup"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Create Donation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
