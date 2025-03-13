import React from 'react';
import { Calculator, GitCompare, ChevronRight, FileText, Apple } from 'lucide-react';
import { FruitData, getAllFruitsSortedByValue } from '@/utils/fruitData';
import FruitCard from './FruitCard';
import { Link } from 'react-router-dom';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const topFruits = getAllFruitsSortedByValue().slice(0, 5);
  
  // Fake articles for demonstration
  const articles = [
    {
      id: 1,
      title: "Best Fruits for PvP in 2023",
      excerpt: "Discover which fruits dominate the PvP scene this season.",
      date: "Oct 15, 2023",
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "best-fruits-pvp-2023"
    },
    {
      id: 2,
      title: "Trading Guide for Beginners",
      excerpt: "Everything you need to know about fruit trading in Blox Fruits.",
      date: "May 28, 2023",
      image: "https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "trading-guide-beginners"
    },
    {
      id: 3,
      title: "New Fruit: Stats and Value Analysis",
      excerpt: "An in-depth look at the latest fruit addition to the game.",
      date: "May 10, 2023",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
      slug: "new-fruit-stats-analysis"
    }
  ];

  // Fruit categories with icons
  const fruitCategories = [
    { name: "Common", color: "bg-gray-200 text-gray-800" },
    { name: "Uncommon", color: "bg-green-200 text-green-800" },
    { name: "Rare", color: "bg-blue-200 text-blue-800" },
    { name: "Legendary", color: "bg-purple-200 text-purple-800" },
    { name: "Mythical", color: "bg-red-200 text-red-800" },
    { name: "Limited", color: "bg-yellow-200 text-yellow-800" },
    { name: "Gamepass", color: "bg-orange-200 text-orange-800" },
  ];

  return (
    <div className="pt-24 animate-fade-in">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30 z-0"></div>
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Blox Fruits Value Calculator
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Get accurate values for all fruits and make better trading decisions
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => onNavigate('calculator')} className="interactive-button bg-blue-600 flex items-center">
                <Calculator className="mr-2" size={20} />
                Value Calculator
              </button>
              <button onClick={() => onNavigate('comparison')} className="interactive-button bg-purple-600 flex items-center">
                <GitCompare className="mr-2" size={20} />
                Fruits Comparison
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-white">Fruit Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {fruitCategories.map((category) => (
              <div 
                key={category.name}
                onClick={() => onNavigate('fruits')}
                className="glass-card p-6 rounded-lg card-hover cursor-pointer text-center"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full ${category.color}`}>
                  <Apple size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{category.name}</h3>
                <p className="text-gray-400 text-sm">Browse {category.name.toLowerCase()} fruits</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Fruits Section */}
      <section className="bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">Top Valued Fruits</h2>
            <button 
              onClick={() => onNavigate('fruits')}
              className="text-blue-400 hover:text-blue-300 flex items-center"
            >
              View All
              <ChevronRight size={16} className="ml-1" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {topFruits.map((fruit: FruitData) => (
              <FruitCard key={fruit.id} fruit={fruit} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">Latest Articles</h2>
            <Link to="/articles" className="text-blue-400 hover:text-blue-300 flex items-center">
              <FileText size={16} className="mr-1" />
              All Articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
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
                  <p className="text-blue-400 text-sm mb-2">{article.date}</p>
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
          <div className="text-center mt-10">
            <Link to="/articles" className="interactive-button">
              Show More Articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
