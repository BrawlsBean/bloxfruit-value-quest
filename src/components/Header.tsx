
import React, { useState, useEffect } from 'react';
import { Calculator, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onTabChange: (tab: string) => void;
  activeTab: string;
}

const Header: React.FC<HeaderProps> = ({ onTabChange, activeTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'calculator', label: 'Calculator', icon: <Calculator size={18} /> },
    { id: 'comparison', label: 'Comparison', icon: null },
    { id: 'fruits', label: 'Fruits List', icon: null },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 flex items-center justify-between",
        scrolled ? "bg-white/80 backdrop-blur-lg shadow-sm" : "bg-transparent"
      )}
    >
      <div className="flex items-center">
        <h1 className="text-xl font-semibold mr-2">BloxValue</h1>
        <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded-full">v1.0</span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "px-4 py-2 rounded-full transition-all duration-200 flex items-center space-x-2",
              activeTab === tab.id 
                ? "bg-blue-50 text-blue-600" 
                : "text-gray-600 hover:bg-gray-100"
            )}
          >
            {tab.icon && tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden relative">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center space-x-2 px-3 py-2 rounded-full bg-gray-100"
        >
          <span>Menu</span>
          <ChevronDown size={16} className={cn(
            "transition-transform duration-200",
            isMenuOpen ? "transform rotate-180" : ""
          )} />
        </button>

        {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 animate-fade-in">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  onTabChange(tab.id);
                  setIsMenuOpen(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 flex items-center space-x-2",
                  activeTab === tab.id 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                {tab.icon && tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
