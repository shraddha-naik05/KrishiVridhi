import React, { useEffect, useState } from 'react';
import api from '../utils/axios';
import {
  FaBoxOpen,
  FaClipboardList,
  FaRupeeSign,
  FaPlus,
  FaEdit,
  FaTrash,
  FaShoppingCart,
  FaSeedling,
  FaImage,
} from 'react-icons/fa';
import { getProductImage, getCategoryAssets } from '../utils/productImages';

const emptyProduct = {
  name: '',
  category: '',
  price: '',
  quantity: '',
  unit: 'kg',
  description: '',
  images: [],
};

export default function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [formValues, setFormValues] = useState(emptyProduct);
  const [editingProduct, setEditingProduct] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Use centralized product image helper
  const getCardImage = (product) => getProductImage(product);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      const [productRes, orderRes] = await Promise.all([
        api.get('/products/farmer/my-products'),
        api.get('/orders/farmer/me'),
      ]);
      setProducts(productRes.data || []);
      setOrders(orderRes.data || []);
    } catch (err) {
      console.error(err);
      setError('Unable to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormValues(emptyProduct);
    setEditingProduct(null);
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, formValues);
        setSuccess('Product updated successfully');
      } else {
        await api.post('/products', formValues);
        setSuccess('Product created successfully');
      }
      setFormOpen(false);
      resetForm();
      fetchDashboardData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormValues({
      name: product.name || '',
      category: product.category || '',
      price: product.price || '',
      quantity: product.quantity || '',
      unit: product.unit || 'kg',
      description: product.description || '',
      images: product.images || [],
    });
    setFormOpen(true);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${productId}`);
      setSuccess('Product deleted');
      fetchDashboardData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete product');
    }
  };

  const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
  const pendingOrders = orders.filter(
    (o) => ['pending', 'confirmed', 'shipped'].includes(o.orderStatus)
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      <header
        className="text-white py-10 shadow-lg"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(6,95,70,0.9), rgba(34,197,94,0.85)), url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Farmer Control Center</h1>
          <p className="text-white/80 mt-2 max-w-2xl">
            Track sales, manage inventory, and keep your produce front and center for local buyers.
          </p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8 space-y-8">
        {(error || success) && (
          <div
            className={`p-4 rounded border ${
              error
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-green-50 border-green-200 text-green-700'
            }`}
          >
            {error || success}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">Loading dashboard...</div>
        ) : (
          <>
            <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <DashboardCard
                icon={<FaBoxOpen className="text-3xl text-green-600" />}
                label="Active Products"
                value={products.length}
              />
              <DashboardCard
                icon={<FaShoppingCart className="text-3xl text-green-600" />}
                label="Total Orders"
                value={orders.length}
              />
              <DashboardCard
                icon={<FaClipboardList className="text-3xl text-green-600" />}
                label="Pending Orders"
                value={pendingOrders}
              />
              <DashboardCard
                icon={<FaRupeeSign className="text-3xl text-green-600" />}
                label="Total Revenue"
                value={`₹${totalRevenue.toLocaleString()}`}
              />
            </section>

            <section className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Product Catalogue</h2>
                  <p className="text-gray-500 text-sm">Manage what consumers see in the marketplace</p>
                </div>
                <button
                  onClick={() => {
                    resetForm();
                    setFormOpen(true);
                  }}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition"
                >
                  <FaPlus />
                  Add New Product
                </button>
              </div>

              {formOpen && (
                <form onSubmit={handleCreateOrUpdate} className="bg-green-50/70 border border-green-100 rounded-lg p-4 mb-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      required
                      value={formValues.name}
                      onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
                      placeholder="Product name"
                      className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    <input
                      required
                      value={formValues.category}
                      onChange={(e) => setFormValues({ ...formValues, category: e.target.value })}
                      placeholder="Category (e.g., fruits, grains, dairy)"
                      className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    <input
                      required
                      type="number"
                      min="1"
                      value={formValues.price}
                      onChange={(e) => setFormValues({ ...formValues, price: Number(e.target.value) })}
                      placeholder="Price (₹)"
                      className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    <div className="flex gap-2">
                      <input
                        required
                        type="number"
                        min="1"
                        value={formValues.quantity}
                        onChange={(e) =>
                          setFormValues({ ...formValues, quantity: Number(e.target.value) })
                        }
                        placeholder="Quantity"
                        className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none w-full"
                      />
                      <select
                        value={formValues.unit}
                        onChange={(e) => setFormValues({ ...formValues, unit: e.target.value })}
                        className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                      >
                        <option value="kg">kg</option>
                        <option value="g">g</option>
                        <option value="liters">liters</option>
                        <option value="pieces">pieces</option>
                      </select>
                    </div>
                  </div>
                  <textarea
                    rows="3"
                    value={formValues.description}
                    onChange={(e) =>
                      setFormValues({ ...formValues, description: e.target.value })
                    }
                    placeholder="Describe freshness, growing method, certifications, etc."
                    className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none"
                  />
                  
                  {/* Image Selection */}
                  {formValues.category && ['fruits', 'vegetables', 'grains', 'dairy'].includes(formValues.category.toLowerCase()) && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <FaImage /> Select Product Image
                      </label>
                      <div className="grid grid-cols-4 md:grid-cols-6 gap-2 max-h-48 overflow-y-auto border rounded p-2 bg-white">
                        {getCategoryAssets(formValues.category).map((imgPath, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setFormValues({ ...formValues, images: [imgPath] });
                            }}
                            className={`relative border-2 rounded overflow-hidden transition ${
                              formValues.images?.[0] === imgPath
                                ? 'border-green-600 ring-2 ring-green-300'
                                : 'border-gray-200 hover:border-green-400'
                            }`}
                          >
                            <img
                              src={imgPath}
                              alt={`Option ${idx + 1}`}
                              className="w-full h-20 object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = '<div class="w-full h-20 bg-gray-100 flex items-center justify-center text-xs text-gray-400">No Image</div>';
                              }}
                            />
                            {formValues.images?.[0] === imgPath && (
                              <div className="absolute top-1 right-1 bg-green-600 text-white rounded-full p-1">
                                <FaImage size={10} />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                      {formValues.images?.[0] && (
                        <p className="text-xs text-gray-500 mt-1">
                          Selected: {formValues.images[0].split('/').pop()}
                        </p>
                      )}
                    </div>
                  )}
                  
                  <div className="flex gap-4 justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setFormOpen(false);
                        resetForm();
                      }}
                      className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:opacity-60"
                    >
                      {submitting
                        ? 'Saving...'
                        : editingProduct
                        ? 'Update Product'
                        : 'Create Product'}
                    </button>
                  </div>
                </form>
              )}

              {products.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  No products yet. Start by adding your first listing.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {products.map((product) => (
                    <article
                      key={product._id}
                      className="border rounded-lg shadow-sm hover:shadow-lg transition bg-white overflow-hidden"
                    >
                      <div className="h-44 w-full bg-gray-100 relative overflow-hidden">
                        <img
                          src={getCardImage(product)}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = `https://source.unsplash.com/400x300/?${encodeURIComponent(product.name + ' ' + product.category)}`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      </div>
                      <div className="p-4 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-green-100 rounded">
                            <FaSeedling className="text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{product.name}</h3>
                            <p className="text-sm text-gray-500 capitalize">{product.category}</p>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm flex-1">{product.description}</p>
                        <dl className="mt-4 text-sm text-gray-600">
                          <div className="flex justify-between">
                            <dt>Price</dt>
                            <dd className="font-semibold text-green-700">₹{product.price}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt>Stock</dt>
                            <dd>
                              {product.quantity} {product.unit || 'kg'}
                            </dd>
                          </div>
                          <div className="flex justify-between">
                            <dt>Status</dt>
                            <dd className={product.isAvailable ? 'text-green-600' : 'text-red-500'}>
                              {product.isAvailable ? 'Available' : 'Hidden'}
                            </dd>
                          </div>
                        </dl>
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="flex-1 inline-flex items-center justify-center gap-2 border border-blue-600 text-blue-600 rounded py-2 hover:bg-blue-50 transition"
                          >
                            <FaEdit /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="flex-1 inline-flex items-center justify-center gap-2 border border-red-600 text-red-600 rounded py-2 hover:bg-red-50 transition"
                          >
                            <FaTrash /> Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-semibold">Recent Orders</h2>
                  <p className="text-sm text-gray-500">Stay on top of fulfilment</p>
                </div>
              </div>
              {orders.length === 0 ? (
                <div className="text-center text-gray-500 py-8">No orders yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500 uppercase tracking-wide text-xs border-b">
                        <th className="py-3 pr-4">Order ID</th>
                        <th className="py-3 pr-4">Consumer</th>
                        <th className="py-3 pr-4">Items</th>
                        <th className="py-3 pr-4">Total</th>
                        <th className="py-3 pr-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 8).map((order) => (
                        <tr key={order._id} className="border-b last:border-0">
                          <td className="py-3 pr-4 font-mono text-xs text-gray-500">
                            #{order._id.slice(-6)}
                          </td>
                          <td className="py-3 pr-4">
                            <div className="font-semibold">{order.consumerId?.name}</div>
                            <div className="text-xs text-gray-500">{order.consumerId?.phone}</div>
                          </td>
                          <td className="py-3 pr-4">
                            {order.products
                              .map((item) => `${item.productId?.name} × ${item.quantity}`)
                              .join(', ')}
                          </td>
                          <td className="py-3 pr-4 font-semibold">₹{order.totalAmount}</td>
                          <td className="py-3 pr-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs capitalize ${
                                order.orderStatus === 'delivered'
                                  ? 'bg-green-100 text-green-700'
                                  : order.orderStatus === 'shipped'
                                  ? 'bg-blue-100 text-blue-700'
                                  : order.orderStatus === 'confirmed'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {order.orderStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

function DashboardCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-lg shadow p-5 flex items-center gap-4">
      <div className="p-3 bg-green-50 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
