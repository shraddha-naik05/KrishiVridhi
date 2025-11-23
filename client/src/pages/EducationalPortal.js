import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { FaBook, FaVideo, FaFileAlt, FaGraduationCap, FaSearch, FaEye, FaYoutube } from 'react-icons/fa';
import { getEducationImage } from '../utils/educationImages';

export default function EducationalPortal() {
  const [content, setContent] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [videoResources, setVideoResources] = useState([]);
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoError, setVideoError] = useState('');
  const [articleResources, setArticleResources] = useState([]);
  const [articleLoading, setArticleLoading] = useState(false);
  const [articleError, setArticleError] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    fetchVideoResources(search);
    fetchArticleResources(search);
  }, [search]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await api.get('/education');
      setContent(response.data || []);
    } catch (error) {
      console.error('Failed to load educational content:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchVideoResources = async (term) => {
    try {
      setVideoLoading(true);
      setVideoError('');

      const apiKey = process.env.REACT_APP_YOUTUBE_API_KEY;
      if (!apiKey) {
        console.warn('Missing REACT_APP_YOUTUBE_API_KEY, falling back to curated videos.');
        setVideoResources([
          {
            id: 'drip-irrigation-masterclass',
            title: 'Drip Irrigation Masterclass',
            description: 'Practical walkthrough on planning, installing, and maintaining drip irrigation for small & medium farms.',
            channelTitle: 'AgriTech Network',
            publishedAt: '2023-08-01T00:00:00Z',
            thumbnail: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
            url: 'https://www.youtube.com/results?search_query=drip+irrigation+masterclass',
          },
          {
            id: 'organic-fertilizer-lab',
            title: 'Organic Fertilizer Lab',
            description: 'Learn how to convert farm waste into high-quality compost and bio-slurry fertilizers.',
            channelTitle: 'Sustainable Farming Lab',
            publishedAt: '2023-05-10T00:00:00Z',
            thumbnail: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
            url: 'https://www.youtube.com/results?search_query=organic+fertilizer+tutorial',
          },
          {
            id: 'precision-agriculture-intro',
            title: 'Precision Agriculture with Drones & Sensors',
            description: 'See how farmers collect NDVI data, analyze soil moisture, and make input decisions with AI tools.',
            channelTitle: 'Modern Farmer',
            publishedAt: '2024-01-15T00:00:00Z',
            thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80',
            url: 'https://www.youtube.com/results?search_query=precision+agriculture+drones',
          },
        ]);
        return;
      }

      const query = encodeURIComponent(term?.trim() || 'sustainable agriculture');
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&part=snippet&type=video&maxResults=8&safeSearch=moderate&relevanceLanguage=en&q=${query}`
      );

      if (!response.ok) {
        throw new Error('Failed to talk to YouTube');
      }

      const data = await response.json();
      const list = (data.items || []).map((item) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        channelTitle: item.snippet.channelTitle,
        publishedAt: item.snippet.publishedAt,
        thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      }));
      setVideoResources(list);
    } catch (error) {
      console.error('Failed to fetch video resources:', error);
      setVideoError(error.message || 'Unable to load live video tutorials right now. Please try again later.');
    } finally {
      setVideoLoading(false);
    }
  };

  const fetchArticleResources = async (term) => {
    try {
      setArticleLoading(true);
      setArticleError('');

      const articleKey =
        (typeof process !== 'undefined' ? process.env?.REACT_APP_ARTICLE_API_KEY : undefined) ||
        (typeof import.meta !== 'undefined' ? import.meta.env?.VITE_ARTICLE_API_KEY : undefined);

      if (!articleKey) {
        console.warn('Missing Article API key, falling back to curated reading list.');
        setArticleResources([
          {
            id: 'ieee-precision-farming',
            title: 'Precision Farming with IoT Sensors',
            source: 'IEEE Xplore',
            description:
              'How low-power IoT nodes improve decision-making for irrigation, fertilization, and crop health.',
            publishedAt: '2023-09-12T00:00:00Z',
            url: 'https://ieeexplore.ieee.org/document/9351722',
          },
          {
            id: 'un-food-systems',
            title: 'UN Report on Climate-Resilient Food Systems',
            source: 'United Nations FAO',
            description:
              'Policy recommendations and field case studies on adapting agriculture to climate volatility.',
            publishedAt: '2024-02-20T00:00:00Z',
            url: 'https://www.fao.org/climate-change',
          },
          {
            id: 'harvard-soil-health',
            title: 'Soil Health Indicators for Regenerative Farms',
            source: 'Harvard Business Review',
            description:
              'Business and agronomic KPIs that help farmers monetize regenerative practices.',
            publishedAt: '2023-11-03T00:00:00Z',
            url: 'https://hbr.org/2023/11/soil-health-indicators',
          },
        ]);
        return;
      }

      const query = encodeURIComponent(term?.trim() || 'sustainable agriculture');
      const response = await fetch(
        `https://newsapi.org/v2/everything?language=en&sortBy=publishedAt&pageSize=6&q=${query}&apiKey=${articleKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch live articles');
      }

      const data = await response.json();
      const articles = (data.articles || []).map((item, index) => ({
        id: item.url || `article-${index}`,
        title: item.title,
        description: item.description,
        source: item.source?.name || 'News Source',
        publishedAt: item.publishedAt,
        url: item.url,
      }));
      setArticleResources(articles);
    } catch (error) {
      console.error('Failed to fetch article resources:', error);
      setArticleError(error.message || 'Unable to load external articles right now.');
    } finally {
      setArticleLoading(false);
    }
  };

  const handleViewContent = async (contentId) => {
    try {
      await api.get(`/education/${contentId}`);
      // Increment view count handled by backend
      fetchContent(); // Refresh to update view count
    } catch (error) {
      console.error('Failed to view content:', error);
    }
  };

  const getCardImage = (item) => {
    return getEducationImage(item);
  };

  const filtered = content.filter(item => {
    const matchFilter = filter === 'all' || item.category === filter;
    const matchSearch = (item.title + ' ' + (item.content || '')).toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const categories = ['all', 'tutorial', 'article', 'video'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      <header
        className="text-white py-12 shadow-lg"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(6,95,70,0.9), rgba(34,197,94,0.85)), url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
              <FaGraduationCap className="text-4xl" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Learning Hub</h1>
              <p className="text-white/90 mt-2 max-w-2xl">
                Grow your skills with expert tutorials, articles, and video resources on modern agriculture
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
          <div className="relative">
            <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
            <input
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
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
              className={`px-5 py-2.5 rounded-lg font-medium transition ${
                filter === c
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-white border border-gray-300 hover:bg-gray-50 text-gray-700'
              }`}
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
              <article key={item._id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-56 w-full bg-gray-100 relative overflow-hidden">
                  <img
                    src={getCardImage(item)}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      e.target.src = `https://source.unsplash.com/800x600/?${encodeURIComponent(item.title + ' agriculture')}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 bg-green-600/95 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full capitalize shadow-lg">
                    {item.category || 'tutorial'}
                  </div>
                  <div className="absolute bottom-3 right-3">
                    {item.category === 'video' && <FaVideo className="text-white text-xl drop-shadow-lg" />}
                    {item.category === 'article' && <FaFileAlt className="text-white text-xl drop-shadow-lg" />}
                    {item.category === 'tutorial' && <FaBook className="text-white text-xl drop-shadow-lg" />}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">{item.content}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full font-medium">
                      {item.difficulty || 'Beginner'}
                    </span>
                    <div className="flex gap-2">
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg transition font-medium"
                        >
                          Open Resource
                        </a>
                      )}
                      {(item.videoUrl || !item.externalUrl) && (
                        <button
                          type="button"
                          onClick={() => handleViewContent(item._id)}
                          className="text-xs bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-lg flex items-center gap-1.5 transition font-medium"
                        >
                          <FaEye size={12} />
                          View ({item.views || 0})
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* External Video Resources */}
        <section className="mt-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FaYoutube className="text-red-600" /> Live Video Tutorials
              </h2>
              <p className="text-sm text-gray-500">
                Curated from YouTube based on your search topic ({search || 'sustainable agriculture'})
              </p>
            </div>
            <span className="text-xs uppercase tracking-wide text-gray-400">
              Powered by YouTube Data API
            </span>
          </div>

          {videoError && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
              {videoError}
            </div>
          )}

          {videoLoading ? (
            <div className="text-center py-8 text-gray-500">Loading live tutorials…</div>
          ) : videoResources.length === 0 ? (
            <div className="bg-white rounded shadow p-6 text-center text-gray-500">
              No external videos found for this topic. Try a different search term.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoResources.map((video) => (
                <article
                  key={video.id}
                  className="bg-white rounded shadow hover:shadow-lg transition overflow-hidden flex flex-col"
                >
                  <a href={video.url} target="_blank" rel="noopener noreferrer">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                  </a>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">
                      {new Date(video.publishedAt).toLocaleDateString()} · {video.channelTitle}
                    </p>
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{video.title}</h3>
                    <p className="text-sm text-gray-600 flex-1 line-clamp-3">
                      {video.description || 'Watch this tutorial on YouTube.'}
                    </p>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center gap-2 bg-red-600 text-white text-sm font-medium px-4 py-2 rounded hover:bg-red-700 transition"
                    >
                      <FaYoutube /> Watch on YouTube
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* External Article Resources */}
        <section className="mt-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FaBook className="text-green-600" /> Industry Insights & Articles
              </h2>
              <p className="text-sm text-gray-500">
                Latest publications matching "{search || 'sustainable agriculture'}"
              </p>
            </div>
            <span className="text-xs uppercase tracking-wide text-gray-400">
              Powered by Article API / curated resources
            </span>
          </div>

          {articleError && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
              {articleError}
            </div>
          )}

          {articleLoading ? (
            <div className="text-center py-8 text-gray-500">Pulling latest articles…</div>
          ) : articleResources.length === 0 ? (
            <div className="bg-white rounded shadow p-6 text-center text-gray-500">
              No external articles found for this topic. Try a different search term.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articleResources.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded shadow hover:shadow-lg transition p-5 flex flex-col"
                >
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">
                    {new Date(article.publishedAt).toLocaleDateString()} · {article.source}
                  </p>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 flex-1 line-clamp-3">
                    {article.description || 'Read the full article for more insights.'}
                  </p>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded hover:bg-green-700 transition"
                  >
                    <FaBook /> Open Article
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
