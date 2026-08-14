import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { FaShoppingCart, FaTrash, FaPlus, FaMinus, FaCheckCircle, FaTimes, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { getProductImage } from '../utils/productImages';

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updating, setUpdating] = useState({});
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.role !== 'consumer') {
      navigate('/consumer-dashboard');
      return;
    }
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/cart');
      setCart(response.data);
    } catch (error) {
      setError('Failed to load cart. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveItem(itemId);
      return;
    }

    try {
      setUpdating({ ...updating, [itemId]: true });
      setError('');
      await api.put(`/cart/update/${itemId}`, { quantity: newQuantity });
      await fetchCart();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update quantity');
    } finally {
      setUpdating({ ...updating, [itemId]: false });
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      setUpdating({ ...updating, [itemId]: true });
      setError('');
      await api.delete(`/cart/remove/${itemId}`);
      setSuccess('Item removed from cart');
      await fetchCart();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to remove item');
    } finally {
      setUpdating({ ...updating, [itemId]: false });
    }
  };

  const handleCheckout = async () => {
    if (!cart || !cart.items || cart.items.length === 0) {
      setError('Your cart is empty');
      return;
    }

    try {
      setError('');
      // Create order from cart items
      const orderData = {
        products: cart.items.map(item => ({
          productId: item.productId._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount: cart.totalAmount,
        deliveryAddress: user.address || 'Address not provided',
      };

      const response = await api.post('/orders', orderData);
      setSuccess('Order placed successfully!');
      
      // Clear cart
      await api.delete('/cart/clear');
      
      setTimeout(() => {
        navigate('/consumer-dashboard');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to place order');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      {/* Header */}
      <header
        className="text-white py-10 shadow-lg"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(6,95,70,0.9), rgba(34,197,94,0.85)), url('https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
              <FaShoppingCart className="text-4xl" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Shopping Cart</h1>
              <p className="text-white/80 mt-2">Review your items before checkout</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        {/* Error/Success Messages */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded mb-4 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">
              <FaTimes />
            </button>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 text-green-700 px-4 py-3 rounded mb-4 flex items-center gap-2">
            <FaCheckCircle />
            <span>{success}</span>
            <button onClick={() => setSuccess('')} className="ml-auto text-green-700 hover:text-green-900">
              <FaTimes />
            </button>
          </div>
        )}

        {!cart || !cart.items || cart.items.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Start shopping to add items to your cart</p>
            <button
              onClick={() => navigate('/marketplace')}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg transition"
            >
              Browse Marketplace
              <FaArrowRight />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => {
                const product = item.productId || {};
                const isUpdating = updating[item._id];
                // Determine image source: prefer DB-provided local asset, else fallback to helper
                const imgSrc = (product.images && product.images.length > 0 && product.images[0])
                  ? (product.images[0].startsWith('/') ? product.images[0] : `/${product.images[0]}`)
                  : getProductImage(product);
                // Debug: log which image path is used for this product
                console.log('Cart image debug:', product.name, imgSrc);
                
                return (
                  <div
                    key={item._id}
                    className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition"
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* Product Image */}
                      <div className="w-full sm:w-48 h-48 sm:h-auto bg-gray-100 flex-shrink-0 relative overflow-hidden">
                        <img
                          src={imgSrc}
                          alt={product.name || 'Product'}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = `https://source.unsplash.com/400x400/?${encodeURIComponent(product.name || 'product')}`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 p-4 flex flex-col">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-800 mb-1">
                            {product.name || 'Product'}
                          </h3>
                          <p className="text-sm text-gray-500 capitalize mb-2">
                            {product.category || 'Category'}
                          </p>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                            {product.description || 'No description available'}
                          </p>
                          
                          <div className="flex items-center gap-4 mb-3">
                            <span className="text-xl font-bold text-green-600">
                              ₹{item.price?.toLocaleString()}
                            </span>
                            <span className="text-sm text-gray-500">
                              per {product.unit || 'kg'}
                            </span>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-700">Quantity:</span>
                            <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
                              <button
                                onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                                disabled={isUpdating || item.quantity <= 1}
                                className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                              >
                                <FaMinus size={12} />
                              </button>
                              <span className="px-4 py-1 text-sm font-semibold min-w-[3rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                                disabled={isUpdating || (product.quantity && item.quantity >= product.quantity)}
                                className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                              >
                                <FaPlus size={12} />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-500">Subtotal</p>
                              <p className="text-lg font-bold text-gray-800">
                                ₹{((item.price || 0) * (item.quantity || 0)).toLocaleString()}
                              </p>
                            </div>
                            <button
                              onClick={() => handleRemoveItem(item._id)}
                              disabled={isUpdating}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                              title="Remove item"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
                
                {/* Product List with Images and Titles */}
                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {cart.items.map((item) => {
                    const product = item.productId || {};
                    const imgSrc = (product.images && product.images.length > 0 && product.images[0])
                      ? (product.images[0].startsWith('/') ? product.images[0] : `/${product.images[0]}`)
                      : getProductImage(product);
                    
                    return (
                      <div key={item._id} className="flex items-center gap-3 pb-3 border-b border-gray-100 last:border-0">
                        <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                          <img
                            src={imgSrc}
                            alt={product.name || 'Product'}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = `https://source.unsplash.com/100x100/?${encodeURIComponent(product.name || 'product')}`;
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-gray-800 truncate">
                            {product.name || 'Product'}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {item.quantity} × ₹{item.price?.toLocaleString() || 0}
                          </p>
                          <p className="text-xs font-medium text-green-600 mt-1">
                            ₹{((item.price || 0) * (item.quantity || 0)).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="space-y-3 mb-4 border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Items ({cart.items.length})</span>
                    <span className="text-gray-800">₹{cart.totalAmount?.toLocaleString() || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery</span>
                    <span className="text-gray-800">Free</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-gray-800">Total</span>
                      <span className="text-2xl font-bold text-green-600">
                        ₹{cart.totalAmount?.toLocaleString() || 0}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <FaCheckCircle />
                  Proceed to Checkout
                </button>

                <button
                  onClick={() => navigate('/marketplace')}
                  className="w-full mt-3 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 rounded-lg transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

