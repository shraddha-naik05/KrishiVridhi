import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaHandsHelping, FaLeaf, FaMapMarkerAlt, FaBox, FaSearch, FaPlus } from 'react-icons/fa';

export default function DonationHub() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user')) || {};

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const r = await axios.get('/api/donations');
      setDonations(r.data || []);
      setError('');
    } catch (e) {
      setError('Failed to load donations');
    } finally {
      setLoading(false);
    }
  };

  const filtered = donations.filter(d => {
    const s = (d.productName + ' ' + (d.pickupLocation || '')).toLowerCase();
    return s.includes(searchTerm.toLowerCase()) && (filterStatus === 'all' || d.donationStatus === filterStatus);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold">Donation Hub</h1>
          <p className="text-green-100">Reduce food wastage — donate surplus produce</p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow">
            Total Donations: <b>{donations.length}</b>
          </div>
          <div className="bg-white p-4 rounded shadow">
            Available: <b>{donations.filter(d => d.donationStatus==='available').length}</b>
          </div>
          <div className="bg-white p-4 rounded shadow">
            Prevented Waste: <b>{donations.length * 50}kg</b>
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
                onChange={e=>setFilterStatus(e.target.value)}
              >
                <option value="all">All</option>
                <option value="available">Available</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
              <button
                onClick={fetchDonations}
                className="px-4 bg-green-600 text-white rounded"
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
              <div key={d._id} className="bg-white rounded-lg shadow overflow-hidden border-l-4 border-green-500">
                <div className="p-4">
                  <h3 className="text-lg font-bold">{d.productName}</h3>
                  <p className="text-sm text-gray-600">{d.description}</p>
                  <div className="mt-3 text-sm text-gray-700">
                    <div className="flex items-center gap-2"><FaBox /> <span>{d.quantity} {d.unit}</span></div>
                    <div className="flex items-center gap-2 mt-1"><FaMapMarkerAlt /> <span>{d.pickupLocation}</span></div>
                  </div>
                  <div className="mt-4">
                    <button className="w-full bg-green-600 text-white py-2 rounded">Learn & Claim</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
