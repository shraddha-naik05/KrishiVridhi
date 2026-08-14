import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { FaSearch, FaShoppingCart, FaStar, FaHeart, FaShoppingBag, FaTimes, FaCheckCircle, FaLeaf } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { getProductImage } from '../utils/productImages';

export default function ProductMarketplace() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all'); // Default to show all categories
  const [sortBy, setSortBy] = useState('newest');
  const [addingToCart, setAddingToCart] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, filterCategory, sortBy]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/products');
      // Debug: log fetched count to browser console
      console.log('Fetched products count:', Array.isArray(response.data) ? response.data.length : 0);
      setProducts(response.data);
      setError('');
    } catch (error) {
      setError('Failed to load products. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product, qty = 1) => {
    if (!user || !user.id) {
      setError('Please login to add items to cart');
      setTimeout(() => {
        navigate('/login?redirect=/marketplace');
      }, 1500);
      return;
    }

    if (user.role !== 'consumer') {
      setError('Only consumers can add products to cart');
      return;
    }

    try {
      setAddingToCart({ ...addingToCart, [product._id]: true });
      setError('');
      setSuccess('');

      console.log('Adding to cart:', product._id, qty);
      const resp = await api.post('/cart/add', {
        productId: product._id,
        quantity: qty,
      });

      console.log('Add to cart response:', resp?.data);

      setSuccess(`${product.name} added to cart!`);
      setTimeout(() => setSuccess(''), 3000);
      setSelectedProduct(null);
    } catch (error) {
      if (error.response?.status === 401) {
        setError('Please login to add items to cart');
        setTimeout(() => {
          navigate('/login?redirect=/marketplace');
        }, 1500);
      } else {
        setError(error.response?.data?.message || 'Failed to add to cart');
      }
      console.error(error);
    } finally {
      setAddingToCart({ ...addingToCart, [product._id]: false });
    }
  };

  const filterAndSortProducts = () => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
      return matchesSearch && matchesCategory;
    });

    // Exclude specific product cards per request (remove from marketplace view)
    const shouldExclude = (product) => {
      if (!product || !product.name) return false;
      const n = product.name.toString().toLowerCase();
      // Remove: fresh cauliflower, coriander powder, sweet muskmelon, fresh curd
      if (n.includes('cauliflower')) return true;
      if (n.includes('muskmelon')) return true;
      if (n.includes('curd')) return true;
      if (n.includes('coriander powder')) return true;
      // handle possible misspelling or split terms
      if (n.includes('coriander') && n.includes('powder')) return true;
      return false;
    };

    filtered = filtered.filter(p => !shouldExclude(p));

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredProducts(filtered);
  };

  const categories = [
    { value: 'all', label: 'All Products', icon: '🍎' },
    { value: 'fruits', label: 'Fruits', icon: '🍊' },
    { value: 'vegetables', label: 'Vegetables', icon: '🥬' },
    { value: 'grains', label: 'Grains', icon: '🌾' },
    { value: 'dairy', label: 'Dairy', icon: '🥛' },
    { value: 'spices', label: 'Spices', icon: '🌶️' }
  ];

  const heroImages = {
    header: 'https://images.unsplash.com/photo-1506807803488-8eafc15323c0?auto=format&fit=crop&w=1600&q=80',
    banner: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80',
  };

  // Use centralized product image helper
  const getCardImage = (product) => getProductImage(product);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading fresh fruits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* BigBasket Style Header */}
      <div
        className="border-b border-gray-200 sticky top-0 z-40 shadow-sm bg-gradient-to-r from-green-600 to-green-700"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(20,83,45,0.95), rgba(22,101,52,0.9)), url(${heroImages.header})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto max-w-7xl px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-xl shadow-lg">
                <FaLeaf className="text-3xl" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Krishi Vridhi Marketplace</h1>
                <p className="text-sm text-green-100 mt-1">Fresh Farm Produce • Direct from Farmers</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {user && user.role === 'consumer' && (
                <button
                  onClick={() => navigate('/consumer-dashboard')}
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg transition"
                >
                  <FaShoppingBag className="text-xl" />
                  <span className="hidden md:inline font-medium">My Cart</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Hero Banner Section */}
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(34,197,94,0.1), rgba(22,101,52,0.1)), url(${heroImages.banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '200px',
        }}
      >
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-gray-800 mb-3">Fresh & Organic</h2>
            <p className="text-lg text-gray-700 mb-4">
              Discover the finest selection of farm-fresh fruits, vegetables, grains, and dairy products directly from local farmers.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">100% Fresh</span>
              <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">Farm Direct</span>
              <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">Best Prices</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-6">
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

        {/* Search and Filter Bar - BigBasket Style */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for fruits, vegetables..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                />
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setFilterCategory(cat.value)}
                  className={`px-4 py-2 rounded-md whitespace-nowrap font-medium transition ${
                    filterCategory === cat.value
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-2">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-gray-600">
          Showing <span className="font-semibold">{filteredProducts.length}</span> of{' '}
          <span className="font-semibold">{products.length}</span> products
        </div>

        {/* Products Grid - BigBasket Style */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center border border-gray-200">
            <div className="text-6xl mb-4">🍎</div>
            <p className="text-gray-600 text-lg font-medium">No products found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all cursor-pointer group overflow-hidden"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Image */}
                <div className="relative overflow-hidden h-48 bg-gray-100">
                  <img
                    src={getCardImage(product) || `https://source.unsplash.com/400x300/?${encodeURIComponent((product.name || 'produce') + ' ' + (product.category || ''))}`}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const imgSrc = e.target.src;
                      // If local asset failed, try removing double extension
                      if (imgSrc.includes('/assets/')) {
                        const fixedPath = imgSrc.replace(/\.(jpg|jpeg|png|svg)\.(jpg|jpeg)$/i, '.$1');
                        if (fixedPath !== imgSrc) {
                          e.target.src = fixedPath;
                          return;
                        }
                      }
                      // Final fallback to Unsplash
                      const name = (product.name || 'produce').toLowerCase();
                      const category = (product.category || '').toLowerCase();
                      const query = encodeURIComponent(name + ' ' + category);
                      e.target.src = `https://source.unsplash.com/400/300/?${query}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  {!product.isAvailable || product.quantity === 0 ? (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">Out of Stock</span>
                    </div>
                  ) : null}
                  {product.originalPrice && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-3">
                  <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1 min-h-[2.5rem]">
                    {product.name}
                  </h3>
                  
                  {/* Unit */}
                  <p className="text-xs text-gray-500 mb-2">1 {product.unit || 'kg'}</p>

                  {/* Rating */}
                  {product.rating && (
                    <div className="flex items-center gap-1 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            size={10}
                            className={i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">({product.rating})</span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  {user && user.role === 'consumer' ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product, 1);
                      }}
                      disabled={!product.isAvailable || product.quantity === 0 || addingToCart[product._id]}
                      className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 rounded-md transition text-sm"
                    >
                      {addingToCart[product._id] ? (
                        'Adding...'
                      ) : (
                        <>
                          <FaShoppingCart size={14} />
                          Add
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!user || !user.id) {
                          navigate('/login?redirect=/marketplace');
                        } else {
                          navigate('/consumer-dashboard');
                        }
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition text-sm"
                    >
                      <FaShoppingBag size={14} />
                      View
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedProduct(null)}>
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Product Details</h2>
              <button onClick={() => setSelectedProduct(null)} className="text-gray-500 hover:text-gray-700">
                <FaTimes size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Image */}
                <div className="bg-gray-100 rounded-lg overflow-hidden h-96 flex items-center justify-center">
                  {getCardImage(selectedProduct) ? (
                    <img 
                      src={getCardImage(selectedProduct)} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://source.unsplash.com/600x600/?${encodeURIComponent(selectedProduct.name + ' ' + selectedProduct.category)}`;
                      }}
                    />
                  ) : (
                    <FaLeaf className="text-6xl text-gray-300" />
                  )}
                </div>

                {/* Details */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedProduct.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 capitalize">{selectedProduct.category}</p>
                  
                  {selectedProduct.rating && (
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            size={16}
                            className={i < Math.round(selectedProduct.rating) ? 'text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({selectedProduct.rating})</span>
                    </div>
                  )}

                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-gray-900">₹{selectedProduct.price}</span>
                      {selectedProduct.originalPrice && (
                        <>
                          <span className="text-lg text-gray-500 line-through">₹{selectedProduct.originalPrice}</span>
                          <span className="text-sm text-red-600 font-semibold">
                            {Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)}% OFF
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">Per {selectedProduct.unit || 'kg'}</p>
                  </div>

                  <p className="text-gray-700 mb-4">{selectedProduct.description}</p>

                  <div className="space-y-2 mb-6 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Stock:</span>
                      <span className="font-semibold">{selectedProduct.quantity || 0} {selectedProduct.unit || 'kg'}</span>
                    </div>
                    {selectedProduct.location && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-semibold">{selectedProduct.location}</span>
                      </div>
                    )}
                    {selectedProduct.farmerId?.name && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Farmer:</span>
                        <span className="font-semibold">{selectedProduct.farmerId.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Quantity Selector */}
                  {user && user.role === 'consumer' && (
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          max={selectedProduct.quantity}
                          value={quantity}
                          onChange={(e) => setQuantity(Math.max(1, Math.min(selectedProduct.quantity, parseInt(e.target.value) || 1)))}
                          className="w-20 text-center border border-gray-300 rounded-md py-2"
                        />
                        <button
                          onClick={() => setQuantity(Math.min(selectedProduct.quantity, quantity + 1))}
                          className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                        >
                          +
                        </button>
                        <span className="text-sm text-gray-600">({selectedProduct.unit || 'kg'})</span>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {user && user.role === 'consumer' ? (
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct, quantity);
                        setQuantity(1);
                      }}
                      disabled={!selectedProduct.isAvailable || selectedProduct.quantity === 0 || addingToCart[selectedProduct._id]}
                      className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 rounded-md transition"
                    >
                      {addingToCart[selectedProduct._id] ? (
                        'Adding to Cart...'
                      ) : (
                        <>
                          <FaShoppingCart />
                          Add to Cart
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedProduct(null);
                        if (!user || !user.id) {
                          navigate('/login?redirect=/marketplace');
                        } else {
                          navigate('/consumer-dashboard');
                        }
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-md transition"
                    >
                      <FaShoppingBag />
                      Login to Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
