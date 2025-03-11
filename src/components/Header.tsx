
import React, { useState, useEffect } from 'react';
import { Calculator, ChevronDown, List, GitCompare, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fruitTypes } from '@/utils/fruitData';

interface HeaderProps {
  onTabChange: (tab: string) => void;
  activeTab: string;
  onFilterChange?: (filter: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onTabChange, activeTab, onFilterChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFruitsDropdownOpen, setIsFruitsDropdownOpen] = useState(false);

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

  const mainTabs = [
    { id: 'home', label: 'Home', icon: null },
    { id: 'calculator', label: 'Calculator', icon: <Calculator size={18} /> },
    { id: 'comparison', label: 'Comparison', icon: <GitCompare size={18} /> },
    {
      id: 'fruits',
      label: 'Fruits List',
      icon: <List size={18} />,
      dropdown: true,
    },
    { id: 'guide', label: 'Usage Guide', icon: <BookOpen size={18} /> },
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
        <div className="flex items-center mr-4">
          <img src="/logo.png" alt="BloxValue Logo" className="h-8 mr-2" />
          <h1 className="text-xl font-semibold text-white">BloxValue</h1>
          <span className="text-xs text-gray-400 px-2 py-1 bg-gray-800 rounded-full ml-2">v1.0</span>
        </div>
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
                  <div className="absolute mt-2 py-2 w-48 bg-white rounded-lg shadow-lg z-50 border border-gray-200">
                    {fruitOptions.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleFruitTypeClick(type)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-800"
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "px-4 py-2 rounded-full transition-all duration-200 flex items-center space-x-2",
                  activeTab === tab.id 
                    ? "bg-blue-900/50 text-blue-400 border border-blue-700" 
                    : "text-gray-300 hover:bg-gray-800 border border-transparent"
                )}
              >
                {tab.icon && tab.icon}
                <span>{tab.label}</span>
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
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 animate-fade-in z-50 border border-gray-200">
            {mainTabs.map((tab) => (
              tab.dropdown ? (
                <div key={tab.id}>
                  <button
                    onClick={() => onTabChange(tab.id)}
                    className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-800 hover:bg-gray-100"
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
                      className="w-full text-left pl-8 py-2 hover:bg-gray-100 text-gray-800"
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id);
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 flex items-center text-gray-800 hover:bg-gray-100"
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
