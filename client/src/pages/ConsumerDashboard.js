import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaShoppingBag, FaClock, FaCheck, FaChartLine, FaSearch } from 'react-icons/fa';

export default function ConsumerDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const resp = await axios.get('/api/orders/consumer/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(resp.data || []);
      setError('');
    } catch (err) {
      setError('Unable to load orders.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { icon: FaShoppingBag, label: 'Total Orders', value: orders.length },
    { icon: FaCheck, label: 'Delivered', value: orders.filter(o => o.orderStatus === 'delivered').length },
    { icon: FaClock, label: 'In Progress', value: orders.filter(o => o.orderStatus === 'processing').length },
    { icon: FaChartLine, label: 'Total Spent', value: `₹${orders.reduce((s, o) => s + (o.totalAmount || 0), 0)}` },
  ];

  const filtered = orders.filter(order => {
    const matchesSearch =
      order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.deliveryAddress || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || order.orderStatus === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-green-100 mt-1">Track and manage your orders</p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        {error && <div className="mb-6 text-red-600">{error}</div>}

        <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold">{s.value}</p>
              </div>
              <div className="bg-green-600 p-3 rounded">
                <s.icon className="text-white" />
              </div>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <FaSearch className="absolute left-4 top-3 text-gray-400" />
              <input
                className="w-full pl-10 pr-4 py-2 border rounded"
                placeholder="Search by order ID or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <select
                className="w-full px-4 py-2 border rounded"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="delivered">Delivered</option>
              </select>
              <button onClick={fetchOrders} className="px-4 py-2 bg-green-600 text-white rounded">Refresh</button>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="text-center py-16">Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">No orders found</div>
        ) : (
          <div className="space-y-4">
            {filtered.map(order => (
              <div key={order._id} className="bg-white rounded-lg shadow p-6 flex flex-col md:flex-row md:justify-between">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-mono">{order._id}</p>
                  <p className="text-sm text-gray-500 mt-2">Date</p>
                  <p>{new Date(order.createdAt).toLocaleString()}</p>
                </div>

                <div className="mt-4 md:mt-0 text-right">
                  <p className="text-sm text-gray-500">Status</p>
                  <p className={`inline-block px-3 py-1 rounded ${order.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {order.orderStatus}
                  </p>
                  <p className="text-2xl font-bold text-green-600 mt-3">₹{order.totalAmount}</p>
                  <p className="text-sm text-gray-500">Delivery: {order.deliveryAddress}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
