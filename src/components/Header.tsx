
import React, { useState, useEffect } from 'react';
import { Calculator, ChevronDown, List, GitCompare, BookOpen, MessageCircleQuestion, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fruitTypes } from '@/utils/fruitData';
import { Link, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onTabChange: (tab: string) => void;
  activeTab: string;
  onFilterChange?: (filter: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onTabChange, activeTab, onFilterChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFruitsDropdownOpen, setIsFruitsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFruitTypeClick = (type: string) => {
    onTabChange('fruits');
    if (onFilterChange) {
      onFilterChange(type);
    }
    setIsFruitsDropdownOpen(false);
    setIsMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate('/');
    onTabChange('home');
  };

  const handleNavClick = (tab: string, isLink: boolean, path?: string) => {
    if (isLink && path) {
      navigate(path);
    }
    
    onTabChange(tab);
    setIsMenuOpen(false);
  };

  const mainTabs = [
    { id: 'home', label: 'Home', icon: <Home size={18} />, isLink: true, path: '/' },
    { id: 'calculator', label: 'Calculator', icon: <Calculator size={18} />, isLink: false },
    { id: 'comparison', label: 'Comparison', icon: <GitCompare size={18} />, isLink: false },
    {
      id: 'fruits',
      label: 'Fruits List',
      icon: <List size={18} />,
      dropdown: true,
      isLink: false,
    },
    { id: 'guide', label: 'Usage Guide', icon: <BookOpen size={18} />, isLink: false },
    { id: 'faq', label: 'FAQ', icon: <MessageCircleQuestion size={18} />, isLink: true, path: '/faq' },
  ];

  const fruitOptions = [
    ...fruitTypes,
    'gamepass',
    'limited',
    'all'
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 flex items-center justify-between",
        scrolled ? "bg-gray-900/80 backdrop-blur-lg shadow-md border-b border-gray-800" : "bg-transparent"
      )}
    >
      <div className="flex items-center">
        <Link to="/" className="flex items-center mr-4" onClick={handleLogoClick}>
          <img src="/logo.png" alt="BloxValue Logo" className="h-8 mr-2" />
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-1">
        {mainTabs.map((tab) => (
          <div key={tab.id} className="relative">
            {tab.dropdown ? (
              <>
                <button
                  onClick={() => setIsFruitsDropdownOpen(!isFruitsDropdownOpen)}
                  className={cn(
                    "px-4 py-2 rounded-full transition-all duration-200 flex items-center space-x-2",
                    activeTab === tab.id 
                      ? "bg-blue-900/50 text-blue-400 border border-blue-700" 
                      : "text-gray-300 hover:bg-gray-800 border border-transparent"
                  )}
                >
                  {tab.icon && tab.icon}
                  <span>{tab.label}</span>
                  <ChevronDown size={16} className={isFruitsDropdownOpen ? "transform rotate-180" : ""} />
                </button>
                
                {isFruitsDropdownOpen && (
                  <div className="absolute mt-2 py-2 w-48 bg-gray-800 rounded-lg shadow-lg z-50 border border-gray-700">
                    {fruitOptions.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleFruitTypeClick(type)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-700 text-gray-200"
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : tab.isLink ? (
              <button
                onClick={() => handleNavClick(tab.id, tab.isLink, tab.path)}
                className={cn(
                  "px-4 py-2 rounded-full transition-all duration-200 flex items-center space-x-2",
                  activeTab === tab.id 
                    ? "bg-blue-900/50 text-blue-400 border border-blue-700" 
                    : "text-gray-300 hover:bg-gray-800 border border-transparent"
                )}
              >
                {tab.icon && tab.icon}
                <span className="ml-2">{tab.label}</span>
              </button>
            ) : (
              <button
                onClick={() => handleNavClick(tab.id, false)}
                className={cn(
                  "px-4 py-2 rounded-full transition-all duration-200 flex items-center space-x-2",
                  activeTab === tab.id 
                    ? "bg-blue-900/50 text-blue-400 border border-blue-700" 
                    : "text-gray-300 hover:bg-gray-800 border border-transparent"
                )}
              >
                {tab.icon && tab.icon}
                <span className="ml-2">{tab.label}</span>
              </button>
            )}
          </div>
        ))}
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden relative">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center space-x-2 px-3 py-2 rounded-full bg-gray-800 text-white"
        >
          <span>Menu</span>
          <ChevronDown size={16} className={cn(
            "transition-transform duration-200",
            isMenuOpen ? "transform rotate-180" : ""
          )} />
        </button>

        {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg py-2 animate-fade-in z-50 border border-gray-700">
            {mainTabs.map((tab) => (
              tab.dropdown ? (
                <div key={tab.id}>
                  <button
                    onClick={() => onTabChange(tab.id)}
                    className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-200 hover:bg-gray-700"
                  >
                    <div className="flex items-center">
                      {tab.icon && tab.icon}
                      <span className="ml-2">{tab.label}</span>
                    </div>
                    <ChevronDown size={16} />
                  </button>
                  
                  {fruitOptions.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleFruitTypeClick(type)}
                      className="w-full text-left pl-8 py-2 hover:bg-gray-700 text-gray-200"
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              ) : tab.isLink ? (
                <button
                  key={tab.id}
                  onClick={() => handleNavClick(tab.id, tab.isLink, tab.path)}
                  className="w-full text-left px-4 py-2 flex items-center text-gray-200 hover:bg-gray-700"
                >
                  {tab.icon && tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </button>
              ) : (
                <button
                  key={tab.id}
                  onClick={() => {
                    handleNavClick(tab.id, false);
                  }}
                  className="w-full text-left px-4 py-2 flex items-center text-gray-200 hover:bg-gray-700"
                >
                  {tab.icon && tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </button>
              )
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
