
import React, { useState } from 'react';
import Header from '@/components/Header';
import Calculator from '@/components/Calculator';
import ComparisonView from '@/components/ComparisonView';
import FruitCard from '@/components/FruitCard';
import { getAllFruitsSortedByValue } from '@/utils/fruitData';
import { useToast } from '@/components/ui/use-toast';

const Index = () => {
  const [activeTab, setActiveTab] = useState('calculator');
  const { toast } = useToast();
  const allFruits = getAllFruitsSortedByValue();

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    toast({
      title: "Tab Changed",
      description: `You are now viewing the ${tab} tab`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header onTabChange={handleTabChange} activeTab={activeTab} />
      
      <main className="pt-16">
        {activeTab === 'calculator' && <Calculator />}
        {activeTab === 'comparison' && <ComparisonView />}
        {activeTab === 'fruits' && (
          <div className="container mx-auto px-4 py-8 mt-16 max-w-7xl animate-fade-in">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Blox Fruits List</h1>
              <p className="text-gray-600">Complete list of all fruits and their values.</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {allFruits.map(fruit => (
                <FruitCard key={fruit.id} fruit={fruit} showDetails />
              ))}
            </div>
          </div>
        )}
      </main>
      
      <footer className="mt-20 bg-white border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">BloxValue Calculator — A fan-made tool for Blox Fruits</p>
            <p>Not affiliated with Roblox or Blox Fruits. All fruit values are estimates.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
