
import React, { useState, useMemo } from 'react';
import FruitCard from './FruitCard';
import { 
  FruitData, 
  fruitTypes, 
  getAllFruitsSortedByValue,
  getFruitsByType
} from '@/utils/fruitData';
import { 
  calculateTotalValue, 
  formatValue, 
  calculateFruitEquivalent,
  findGoodTradeOptions 
} from '@/utils/calculatorUtils';
import { ChevronDown, ChevronUp, ChevronRight, Filter, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const ComparisonView: React.FC = () => {
  const [selectedFruit1, setSelectedFruit1] = useState<FruitData | null>(null);
  const [selectedFruit2, setSelectedFruit2] = useState<FruitData | null>(null);
  const [filterType, setFilterType] = useState<FruitData['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isComparisonVisible, setIsComparisonVisible] = useState(true);
  const [isTradeVisible, setIsTradeVisible] = useState(true);
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  
  const allFruits = useMemo(() => getAllFruitsSortedByValue(), []);
  
  const filteredFruits = useMemo(() => {
    let fruits = filterType === 'all' ? allFruits : getFruitsByType(filterType);
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      fruits = fruits.filter(fruit => 
        fruit.name.toLowerCase().includes(query) || 
        fruit.description.toLowerCase().includes(query)
      );
    }
    
    return fruits;
  }, [allFruits, filterType, searchQuery]);
  
  const tradeOptions = useMemo(() => {
    if (!selectedFruit1) return [];
    return findGoodTradeOptions(selectedFruit1);
  }, [selectedFruit1]);
  
  const handleFruitClick = (fruit: FruitData) => {
    if (!selectedFruit1) {
      setSelectedFruit1(fruit);
    } else if (!selectedFruit2) {
      setSelectedFruit2(fruit);
    } else {
      setSelectedFruit1(fruit);
      setSelectedFruit2(null);
    }
  };

  const handleFilterTypeChange = (type: FruitData['type'] | 'all') => {
    setFilterType(type);
    setIsFilterDropdownOpen(false);
  };
  
  return (
    <div className="container mx-auto px-4 py-8 mt-16 max-w-7xl animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left column: Fruit Selection */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-white">Select Fruits to Compare</h2>
          
          <div className="flex flex-col space-y-4 mb-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Search fruits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-700 bg-gray-800 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                  className="w-full sm:w-auto flex items-center justify-between space-x-2 px-4 py-2 rounded-full border border-gray-700 bg-gray-800 text-white hover:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <Filter size={16} />
                  <span>{filterType === 'all' ? 'All Types' : filterType}</span>
                  <ChevronDown size={16} />
                </button>
                
                {isFilterDropdownOpen && (
                  <div className="absolute z-10 mt-2 w-full bg-gray-800 rounded-xl shadow-lg border border-gray-700 py-1 animate-fade-in">
                    <button 
                      onClick={() => handleFilterTypeChange('all')}
                      className={cn(
                        "w-full text-left px-4 py-2 hover:bg-gray-700 text-white",
                        filterType === 'all' ? "bg-blue-900 text-blue-100" : ""
                      )}
                    >
                      All Types
                    </button>
                    {fruitTypes.map(type => (
                      <button
                        key={type}
                        onClick={() => handleFilterTypeChange(type)}
                        className={cn(
                          "w-full text-left px-4 py-2 hover:bg-gray-700 text-white",
                          filterType === type ? "bg-blue-900 text-blue-100" : ""
                        )}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            {/* Selected Fruits Display */}
            {(selectedFruit1 || selectedFruit2) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {selectedFruit1 && (
                  <div className="relative">
                    <FruitCard fruit={selectedFruit1} selected showDetails />
                    <button 
                      onClick={() => setSelectedFruit1(null)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                )}
                {selectedFruit2 && (
                  <div className="relative">
                    <FruitCard fruit={selectedFruit2} selected showDetails />
                    <button 
                      onClick={() => setSelectedFruit2(null)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Fruit Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2">
            {filteredFruits.map(fruit => (
              <FruitCard 
                key={fruit.id} 
                fruit={fruit} 
                onClick={() => handleFruitClick(fruit)}
                selected={selectedFruit1?.id === fruit.id || selectedFruit2?.id === fruit.id}
              />
            ))}
            {filteredFruits.length === 0 && (
              <div className="col-span-3 py-10 text-center text-gray-400">
                No fruits found matching your search criteria.
              </div>
            )}
          </div>
        </div>
        
        {/* Right column: Comparison Results */}
        <div>
          {/* Comparison Section */}
          <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden mb-6">
            <div 
              className="flex justify-between items-center p-4 bg-gray-800 cursor-pointer"
              onClick={() => setIsComparisonVisible(!isComparisonVisible)}
            >
              <h2 className="text-xl font-semibold text-white">Value Comparison</h2>
              {isComparisonVisible ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
            </div>
            
            {isComparisonVisible && (
              <div className="p-6 animate-fade-in">
                {selectedFruit1 && selectedFruit2 ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4 items-center text-center">
                      <div>
                        <p className="text-sm text-gray-400 mb-1">First Fruit</p>
                        <p className="font-semibold text-white">{selectedFruit1.name}</p>
                        <p className="text-blue-400 font-mono">{formatValue(calculateTotalValue(selectedFruit1))}</p>
                      </div>
                      
                      <div className="flex items-center justify-center">
                        <ChevronRight size={24} className="text-gray-400" />
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-400 mb-1">Second Fruit</p>
                        <p className="font-semibold text-white">{selectedFruit2.name}</p>
                        <p className="text-blue-400 font-mono">{formatValue(calculateTotalValue(selectedFruit2))}</p>
                      </div>
                    </div>
                    
                    <div className="bg-blue-900/30 rounded-xl p-4 border border-blue-800">
                      <h3 className="font-medium mb-3 text-white">Comparison Results:</h3>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-400">Value Difference:</p>
                          <p className="font-semibold text-white">
                            {formatValue(Math.abs(calculateTotalValue(selectedFruit1) - calculateTotalValue(selectedFruit2)))}
                            {calculateTotalValue(selectedFruit1) > calculateTotalValue(selectedFruit2) 
                              ? " in favor of " + selectedFruit1.name
                              : " in favor of " + selectedFruit2.name}
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-400">Equivalence:</p>
                          <p className="font-semibold text-white">
                            1 {selectedFruit1.name} = {calculateFruitEquivalent(selectedFruit1, selectedFruit2).toFixed(2)} {selectedFruit2.name}
                          </p>
                          <p className="font-semibold text-white">
                            1 {selectedFruit2.name} = {calculateFruitEquivalent(selectedFruit2, selectedFruit1).toFixed(2)} {selectedFruit1.name}
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-400">Fair Trade?</p>
                          <p className={cn(
                            "font-semibold",
                            Math.abs(calculateTotalValue(selectedFruit1) - calculateTotalValue(selectedFruit2)) / calculateTotalValue(selectedFruit2) < 0.1
                              ? "text-green-400"
                              : "text-red-400"
                          )}>
                            {Math.abs(calculateTotalValue(selectedFruit1) - calculateTotalValue(selectedFruit2)) / calculateTotalValue(selectedFruit2) < 0.1
                              ? "Yes, this is a fair trade (within 10% value)"
                              : "No, values differ by more than 10%"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center text-gray-400">
                    <p>Select two fruits to compare their values.</p>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Trade Suggestions Section */}
          <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
            <div 
              className="flex justify-between items-center p-4 bg-gray-800 cursor-pointer"
              onClick={() => setIsTradeVisible(!isTradeVisible)}
            >
              <h2 className="text-xl font-semibold text-white">Trade Suggestions</h2>
              {isTradeVisible ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
            </div>
            
            {isTradeVisible && (
              <div className="p-6 animate-fade-in">
                {selectedFruit1 ? (
                  <div>
                    <p className="mb-4 text-white">
                      Here are fruits you might want to trade your <strong>{selectedFruit1.name}</strong> for:
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
                      {tradeOptions.length > 0 ? (
                        tradeOptions.map(fruit => (
                          <FruitCard 
                            key={fruit.id} 
                            fruit={fruit} 
                            onClick={() => setSelectedFruit2(fruit)}
                          />
                        ))
                      ) : (
                        <p className="col-span-2 text-center text-gray-400 py-4">
                          No better trade options found. You have one of the highest value fruits!
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center text-gray-400">
                    <p>Select a fruit to see trade suggestions.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;
