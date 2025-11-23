import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { FaHandsHelping, FaLeaf, FaMapMarkerAlt, FaBox, FaSearch, FaPlus, FaCheckCircle, FaTimes } from 'react-icons/fa';
import { getDonationImage } from '../utils/donationImages';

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
      <header
        className="text-white py-12 shadow-lg"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(6,95,70,0.9), rgba(34,197,94,0.85)), url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
              <FaHandsHelping className="text-4xl" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Donation Hub</h1>
              <p className="text-white/90 mt-2 max-w-2xl">
                Reduce food wastage — donate surplus produce to help communities in need
              </p>
            </div>
          </div>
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
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Total Donations</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{donations.length}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <FaBox className="text-green-600 text-2xl" />
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Available</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {donations.filter(d => d.donationStatus === 'available').length}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <FaLeaf className="text-green-600 text-2xl" />
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Prevented Waste</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">
                  {donations.reduce((sum, d) => sum + (parseInt(d.quantity) || 0), 0)}
                </p>
                <p className="text-xs text-gray-500 mt-1">{donations[0]?.unit || 'kg'}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <FaHandsHelping className="text-green-600 text-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
              <input
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                placeholder="Search product or location..."
                value={searchTerm}
                onChange={e=>setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <select
                className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="assigned">Assigned</option>
                <option value="collected">Collected</option>
                <option value="distributed">Distributed</option>
              </select>
              {user.role === 'farmer' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-5 py-3 bg-green-600 text-white rounded-lg flex items-center gap-2 hover:bg-green-700 transition font-medium shadow-md"
                >
                  <FaPlus />
                  Create
                </button>
              )}
              <button
                onClick={fetchDonations}
                className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-md"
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
              <div key={d._id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-56 w-full bg-gray-100 relative overflow-hidden">
                  <img
                    src={getDonationImage(d)}
                    alt={d.productName}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      e.target.src = `https://source.unsplash.com/600x400/?${encodeURIComponent(d.productName + ' donation')}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
                  {d.donationStatus === 'available' && (
                    <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      Available
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{d.productName}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">{d.description}</p>
                  <div className="mt-3 space-y-2 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <FaBox className="text-green-600" />
                      <span className="font-medium">{d.quantity} {d.unit}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-green-600" />
                      <span className="text-gray-600">{d.pickupLocation}</span>
                    </div>
                  </div>
                  <div className="mt-5">
                    {d.donationStatus === 'available' && user.role === 'consumer' ? (
                      <button
                        onClick={() => handleClaimDonation(d._id)}
                        disabled={claiming[d._id]}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg transition font-medium shadow-md"
                      >
                        {claiming[d._id] ? 'Claiming...' : 'Claim Donation'}
                      </button>
                    ) : (
                      <div className={`w-full py-3 rounded-lg text-center text-sm font-semibold capitalize ${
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
