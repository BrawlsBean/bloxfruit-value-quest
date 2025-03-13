
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import { Search, ChevronRight } from 'lucide-react';

const Articles = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const allArticles = [
    {
      id: 1,
      title: "Best Fruits for PvP in 2023",
      date: "Oct 15, 2023",
      excerpt: "Discover which fruits dominate the PvP scene this season.",
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "best-fruits-pvp-2023",
      category: "PvP"
    },
    {
      id: 2,
      title: "Trading Guide for Beginners",
      date: "May 28, 2023",
      excerpt: "Everything you need to know about fruit trading in Blox Fruits.",
      image: "https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "trading-guide-beginners",
      category: "Trading"
    },
    {
      id: 3,
      title: "New Fruit: Stats and Value Analysis",
      date: "May 10, 2023",
      excerpt: "An in-depth look at the latest fruit addition to the game.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
      slug: "new-fruit-stats-analysis",
      category: "Value"
    },
    {
      id: 4,
      title: "Understanding Value Changes in the Latest Update",
      date: "June 15, 2023",
      excerpt: "Learn how the recent game update has impacted fruit values across all rarities.",
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "value-changes-latest-update",
      category: "Update"
    },
    {
      id: 5,
      title: "Top 10 Most Valuable Fruits This Season",
      date: "May 28, 2023",
      excerpt: "Discover which fruits are currently worth the most and why traders are seeking them.",
      image: "https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "top-10-valuable-fruits",
      category: "Value"
    },
    {
      id: 6,
      title: "Common Trading Mistakes to Avoid",
      date: "May 10, 2023",
      excerpt: "Learn about the most common pitfalls new traders encounter and how to avoid them.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
      slug: "common-trading-mistakes",
      category: "Trading"
    }
  ];

  // Filter articles based on search query
  const filteredArticles = allArticles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get unique categories for filter buttons
  const categories = ['All', ...new Set(allArticles.map(article => article.category))];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header onTabChange={() => {}} activeTab="" />
      
      <main className="pt-24 animate-fade-in">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30 z-0"></div>
          <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Articles</h1>
              <p className="text-xl mb-8 text-gray-300">
                Latest guides, tips, and news about Blox Fruits
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-800/80 border border-gray-700 rounded-full py-3 px-5 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
              </div>
              
              {/* Category Filters */}
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSearchQuery(category === 'All' ? '' : category)}
                    className={`px-4 py-1.5 rounded-full text-sm ${
                      (category === 'All' && searchQuery === '') || 
                      (category !== 'All' && searchQuery === category)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="bg-gray-900 py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map(article => (
                <Link 
                  key={article.id} 
                  to={`/articles/${article.slug}`} 
                  className="glass-card overflow-hidden rounded-lg card-hover block"
                >
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover" 
                  />
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-blue-400 text-sm">{article.date}</span>
                      <span className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{article.title}</h3>
                    <p className="text-gray-400 mb-4">{article.excerpt}</p>
                    <div className="text-blue-400 hover:text-blue-300 flex items-center text-sm">
                      Read More
                      <ChevronRight size={16} className="ml-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            {filteredArticles.length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-xl font-bold mb-2">No articles found</h3>
                <p className="text-gray-400">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Articles;
