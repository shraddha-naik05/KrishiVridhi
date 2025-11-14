import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBook, FaVideo, FaFileAlt, FaGraduationCap, FaSearch } from 'react-icons/fa';

export default function EducationalPortal() {
  const [content, setContent] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const r = await axios.get('/api/education');
      setContent(r.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filtered = content.filter(item => {
    const matchFilter = filter === 'all' || item.category === filter;
    const matchSearch = (item.title + ' ' + (item.content || '')).toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const categories = ['all', 'tutorial', 'article', 'video'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold">Learning Hub</h1>
          <p className="text-green-100 mt-1">Grow your skills with expert content</p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        <div className="bg-white p-6 rounded shadow mb-6">
          <div className="relative">
            <FaSearch className="absolute left-4 top-3 text-gray-400" />
            <input
              className="w-full pl-10 py-2 border rounded"
              placeholder="Search tutorials, articles, videos..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded ${filter === c ? 'bg-green-600 text-white' : 'bg-white border'}`}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">Loading content...</div>
        ) : filtered.length === 0 ? (
          <div className="bg-white p-12 rounded text-center">No resources found</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(item => (
              <article key={item._id} className="bg-white rounded shadow p-4">
                {item.thumbnail ? (
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-40 object-cover rounded mb-3"
                  />
                ) : (
                  <div className="h-40 bg-green-100 rounded mb-3 flex items-center justify-center">
                    <FaGraduationCap className="text-3xl text-gray-400" />
                  </div>
                )}
                <h3 className="font-bold mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{item.content}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    {item.difficulty || 'Beginner'}
                  </span>
                  <button className="text-sm bg-green-600 text-white px-3 py-1 rounded">View</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
