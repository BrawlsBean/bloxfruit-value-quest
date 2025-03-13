
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Calculator from '@/components/Calculator';
import ComparisonView from '@/components/ComparisonView';
import FruitCard from '@/components/FruitCard';
import HomePage from '@/components/HomePage';
import { getAllFruitsSortedByValue, getFruitsByType, FruitData } from '@/utils/fruitData';
import { useToast } from '@/components/ui/use-toast';

const Index = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [fruitFilter, setFruitFilter] = useState('all');
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const allFruits = getAllFruitsSortedByValue();

  // Reset to home tab when directly accessing the root path
  React.useEffect(() => {
    if (location.pathname === '/') {
      setActiveTab('home');
    }
  }, [location.pathname]);

  const handleTabChange = (tab: string) => {
    if (tab === 'faq') {
      navigate('/faq');
    } else {
      setActiveTab(tab);
      toast({
        title: "Tab Changed",
        description: `You are now viewing the ${tab} tab`,
        duration: 2000,
      });
    }
  };

  const handleFilterChange = (filter: string) => {
    setFruitFilter(filter);
    toast({
      title: "Filter Applied",
      description: `Showing ${filter} fruits`,
      duration: 2000,
    });
  };

  const getFilteredFruits = (): FruitData[] => {
    if (fruitFilter === 'all') {
      return allFruits;
    } else if (fruitFilter === 'gamepass' || fruitFilter === 'limited') {
      // This is a placeholder - you'd need to add these properties to your data model
      return allFruits.filter(fruit => fruit.type === 'mythical'); // Temporary mapping
    } else {
      return getFruitsByType(fruitFilter as any);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header onTabChange={handleTabChange} activeTab={activeTab} onFilterChange={handleFilterChange} />
      
      <main className="pt-16">
        {activeTab === 'home' && <HomePage onNavigate={handleTabChange} />}
        {activeTab === 'calculator' && <Calculator />}
        {activeTab === 'comparison' && <ComparisonView />}
        {activeTab === 'fruits' && (
          <div className="container mx-auto px-4 py-8 mt-16 max-w-7xl animate-fade-in">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Blox Fruits List</h1>
              <p className="text-gray-400">
                {fruitFilter === 'all' 
                  ? 'Complete list of all fruits and their values.' 
                  : `Showing ${fruitFilter} fruits.`}
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {getFilteredFruits().map(fruit => (
                <FruitCard key={fruit.id} fruit={fruit} showDetails />
              ))}
            </div>
          </div>
        )}
        {activeTab === 'guide' && (
          <div className="container mx-auto px-4 py-8 mt-16 max-w-4xl animate-fade-in">
            <div className="glass-card rounded-xl p-8">
              <h1 className="text-3xl font-bold mb-6">Usage Guide</h1>
              
              <div className="space-y-6">
                <section>
                  <h2 className="text-2xl font-semibold mb-3">Calculator</h2>
                  <p className="text-gray-300">Use our calculator to determine the value of your trades. Simply select the fruits you're offering and the fruits you're receiving to see if the trade is fair.</p>
                </section>
                
                <section>
                  <h2 className="text-2xl font-semibold mb-3">Comparison</h2>
                  <p className="text-gray-300">Compare different fruits side by side to see their relative values and make informed trading decisions.</p>
                </section>
                
                <section>
                  <h2 className="text-2xl font-semibold mb-3">Fruits List</h2>
                  <p className="text-gray-300">Browse our comprehensive list of all fruits in the game, filterable by rarity:</p>
                  <ul className="list-disc list-inside mt-2 text-gray-300">
                    <li>Common - Basic fruits with low trading value</li>
                    <li>Uncommon - Slightly better fruits with moderate value</li>
                    <li>Rare - Higher tier fruits with good trading value</li>
                    <li>Legendary - Premium fruits with excellent trading value</li>
                    <li>Mythical - The most sought-after fruits with top trading value</li>
                    <li>Gamepass - Special fruits requiring gamepass (coming soon)</li>
                    <li>Limited - Time-limited special event fruits (coming soon)</li>
                  </ul>
                </section>
                
                <section>
                  <h2 className="text-2xl font-semibold mb-3">Trading Tips</h2>
                  <ul className="list-disc list-inside text-gray-300">
                    <li>Always check the current market value before trading</li>
                    <li>Rarity doesn't always determine value - some lower rarity fruits are in high demand</li>
                    <li>Values can change based on game updates</li>
                    <li>Consider awakened vs non-awakened status of fruits</li>
                  </ul>
                </section>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <footer className="mt-20 bg-gray-900 border-t border-gray-800 py-8">
        <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Copyright */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center mb-4">
              <img src="/logo.png" alt="BloxValue Logo" className="h-8 mr-2" />
              <h2 className="text-xl font-semibold text-white">BloxValue</h2>
              <span className="text-xs text-gray-400 ml-2 px-2 py-1 bg-gray-800 rounded-full">v1.0</span>
            </div>
            <p className="text-sm text-gray-400">© 2023 BloxValue. All rights reserved.</p>
          </div>
          
          {/* Disclaimer */}
          <div className="text-center">
            <h3 className="text-lg font-medium text-white mb-3">Disclaimer</h3>
            <p className="text-sm text-gray-400">
              BloxValue is not affiliated with Roblox or Blox Fruits. 
              All fruit values are estimates and subject to change.
            </p>
          </div>
          
          {/* Important Links */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-lg font-medium text-white mb-3">Important Links</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
