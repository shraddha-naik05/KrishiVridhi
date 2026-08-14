import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { FaShoppingBag, FaClock, FaCheck, FaChartLine, FaSearch, FaEye, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { getProductImage } from '../utils/productImages';

export default function ConsumerDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const resp = await api.get(`/orders/consumer/${user.id}`);
      setOrders(resp.data || []);
      setError('');
    } catch (err) {
      setError('Unable to load orders. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { icon: FaShoppingBag, label: 'Total Orders', value: orders.length },
    { icon: FaCheck, label: 'Delivered', value: orders.filter(o => o.orderStatus === 'delivered').length },
    { icon: FaClock, label: 'Pending', value: orders.filter(o => ['pending', 'confirmed', 'shipped'].includes(o.orderStatus)).length },
    { icon: FaChartLine, label: 'Total Spent', value: `₹${orders.reduce((s, o) => s + (o.totalAmount || 0), 0).toLocaleString()}` },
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
      <header className="hero-green text-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-green-100 mt-1">Track and manage your orders</p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        {error && <div className="mb-6 text-red-600">{error}</div>}

        {/* Quick Actions */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => navigate('/cart')}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition font-medium shadow-md"
          >
            <FaShoppingCart />
            View Cart
          </button>
          <button
            onClick={() => navigate('/marketplace')}
            className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg transition font-medium"
          >
            <FaShoppingBag />
            Browse Marketplace
          </button>
        </div>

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
              <div key={order._id} className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                <div className="flex flex-col md:flex-row md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-sm text-gray-500">Order ID:</p>
                      <p className="font-mono text-sm">{order._id.substring(0, 8)}...</p>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p className="text-sm text-gray-500 mb-1">Farmer: {order.farmerId?.name || 'N/A'}</p>
                    {order.products && order.products.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Products:</p>
                        <div className="space-y-2">
                          {order.products.map((item, idx) => {
                            // Use populated product if available, otherwise use snapshot fields stored on the order
                            let productName = 'Product';
                            let productImage = null;
                            
                            if (item.productId && typeof item.productId === 'object') {
                              // Product is populated
                              productName = item.productId.name || 'Product';
                              productImage = item.productId.images && item.productId.images.length > 0 
                                ? item.productId.images[0] 
                                : null;
                            } else {
                              // Use stored snapshot data
                              productName = item.name || 'Product';
                              productImage = item.image || null;
                            }
                            
                            // Build product object for getProductImage
                            const product = {
                              name: productName,
                              category: item.productId?.category || '',
                              images: productImage ? [productImage] : []
                            };

                            return (
                              <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-lg p-2">
                                <div className="w-16 h-16 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                                  <img
                                    src={getProductImage(product)}
                                    alt={productName}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.target.src = `https://source.unsplash.com/100x100/?${encodeURIComponent(productName || 'product')}`;
                                    }}
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-800 truncate">
                                    {productName}
                                  </p>
                                  <p className="text-xs text-gray-600">
                                    Qty: {item.quantity} × ₹{item.price} = ₹{(item.quantity * item.price).toFixed(2)}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    {order.deliveryAddress && (
                      <p className="text-sm text-gray-500 mt-2">Delivery: {order.deliveryAddress}</p>
                    )}
                  </div>

                  <div className="text-right md:text-left md:min-w-[150px]">
                    <p className="text-sm text-gray-500 mb-2">Status</p>
                    <span className={`inline-block px-3 py-1 rounded text-sm font-semibold capitalize ${
                      order.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.orderStatus === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.orderStatus}
                    </span>
                    <p className="text-2xl font-bold text-green-600 mt-3">₹{order.totalAmount?.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Payment: <span className={order.paymentStatus === 'completed' ? 'text-green-600' : 'text-yellow-600'}>
                        {order.paymentStatus}
                      </span>
                    </p>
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
