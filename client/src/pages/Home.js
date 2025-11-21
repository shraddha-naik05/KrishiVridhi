import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaLeaf, FaShoppingCart, FaBook, FaHandsHelping, FaArrowRight, FaStar, FaUsers, FaTractor, FaCheckCircle } from 'react-icons/fa';

function Home() {
  const navigate = useNavigate();

  // Module configuration with their designated dashboards
  const modules = [
    { 
      icon: FaShoppingCart, 
      title: 'Marketplace', 
      desc: 'Buy fresh farm products online', 
      color: 'bg-green-500', 
      dashboard: '/marketplace' 
    },
    { 
      icon: FaUsers, 
      title: 'Consumer', 
      desc: 'Manage your orders and preferences', 
      color: 'bg-blue-500', 
      dashboard: '/consumer-dashboard' 
    },
    { 
      icon: FaBook, 
      title: 'Education', 
      desc: 'Learn modern farming techniques', 
      color: 'bg-yellow-500', 
      dashboard: '/education' 
    },
    { 
      icon: FaHandsHelping, 
      title: 'Donation', 
      desc: 'Reduce food wastage sustainably', 
      color: 'bg-purple-500', 
      dashboard: '/donations' 
    },
  ];

  // Handle module click with authentication check
  const handleModuleClick = (e, module) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      // Not authenticated - redirect to login with intended destination
      navigate(`/login?redirect=${encodeURIComponent(module.dashboard)}`);
    } else {
      // Authenticated - redirect directly to dashboard
      navigate(module.dashboard);
    }
  };

  // Handle navigation to marketplace with authentication check
  const handleMarketplaceClick = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate(`/login?redirect=${encodeURIComponent('/marketplace')}`);
    } else {
      navigate('/marketplace');
    }
  };

  const stats = [
    { number: '5000+', label: 'Active Farmers', icon: FaTractor },
    { number: '50K+', label: 'Happy Customers', icon: FaUsers },
    { number: '1M+', label: 'kg Waste Prevented', icon: FaLeaf },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Farmer',
      text: 'Krishivridhi helped me reach customers directly. My income increased by 40%.',
      rating: 5,
    },
    {
      name: 'Priya Singh',
      role: 'Consumer',
      text: 'Fresh organic produce delivered to my doorstep. Best quality I found!',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      role: 'Farmer',
      text: 'The educational content helped me adopt sustainable farming practices.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="hero-green text-white px-4 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
                Krishi Vridhi
              </h1>
              <p className="text-xl text-green-100 mb-2">Connecting Farmers &amp; Consumers</p>
              <p className="text-lg text-green-100 mb-8">for Sustainable Agriculture</p>
              <p className="text-green-100 mb-8 leading-relaxed">
                Bridge the gap between farmers and consumers. Sell fresh produce directly, learn modern farming, and reduce food wastage.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleMarketplaceClick}
                  className="flex items-center gap-2 bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition"
                >
                  Explore Products
                  <FaArrowRight size={18} />
                </button>
                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-green-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800 transition"
                >
                  Join Us Now
                  <FaArrowRight size={18} />
                </Link>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="text-9xl">🌾</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="hero-gold text-white px-4 py-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center">
                  <Icon className="text-5xl text-white drop-shadow mx-auto mb-4" />
                  <p className="text-4xl font-bold text-white">{stat.number}</p>
                  <p className="text-white/80 mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-4 py-16">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Everything you need for sustainable agriculture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, idx) => {
              const Icon = module.icon;
              return (
                <div
                  key={idx}
                  onClick={(e) => handleModuleClick(e, module)}
                  role="button"
                  aria-label={module.title}
                  className="cursor-pointer block bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden border-t-4 border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <div className={`${module.color} p-6 flex justify-center`}>
                    <Icon className="text-5xl text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{module.title}</h3>
                    <p className="text-gray-600">{module.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Choose Krishivridhi?</h2>
              <div className="space-y-4">
                { [
                  'Direct farmer-to-consumer connection',
                  'Fair prices and transparent transactions',
                  'Fresh, organic farm products',
                  'Educational resources for farmers',
                  'Reduce food wastage program',
                  'Secure and easy-to-use platform',
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-600 text-xl mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-lg">{point}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-8xl text-center">🚜</div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="px-4 py-16">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Users Say</h2>
            <p className="text-xl text-gray-600">Real stories from farmers and consumers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-green-500"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" size={16} />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">&quot;{testimonial.text}&quot;</p>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="hero-green text-white px-4 py-16">
        <div className="container mx-auto max-w-7xl text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-green-100 mb-8">Join thousands of farmers and consumers already benefiting from Krishivridhi</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/register"
              className="flex items-center gap-2 bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-green-50 transition"
            >
              Sign Up Now
              <FaArrowRight size={18} />
            </Link>
            <button
              onClick={handleMarketplaceClick}
              className="flex items-center gap-2 bg-green-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800 transition"
            >
              Browse Products
              <FaArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-900 text-white px-4 py-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FaLeaf /> Krishivridhi
              </h3>
              <p className="text-gray-400">Connecting farmers and consumers for sustainable agriculture.</p>
            </div>
            { [
              {
                title: 'Platform',
                links: ['Marketplace', 'Farmer Dashboard', 'Consumer Dashboard'],
              },
              {
                title: 'Learn',
                links: ['Education Hub', 'Blog', 'Resources'],
              },
              {
                title: 'Support',
                links: ['Help Center', 'Contact Us', 'FAQ'],
              },
            ].map((col, idx) => (
              <div key={idx}>
                <h4 className="font-bold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-400 hover:text-white transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Krishivridhi. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
