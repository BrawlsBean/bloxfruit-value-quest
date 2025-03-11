
import React, { useState, useMemo } from 'react';
import FruitCard from './FruitCard';
import { 
  FruitData, 
  getAllFruitsSortedByValue, 
  getFruitById,
  fruitTypes
} from '@/utils/fruitData';
import { 
  calculateTotalValue, 
  formatValue,
  findFruitCombinations
} from '@/utils/calculatorUtils';
import { 
  Calculator as CalculatorIcon, 
  ChevronDown, 
  Filter, 
  Search,
  ArrowLeftRight,
  PlusCircle,
  MinusCircle,
  RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Calculator: React.FC = () => {
  const [selectedFruits, setSelectedFruits] = useState<{ fruit: FruitData, awakened: boolean }[]>([]);
  const [targetFruit, setTargetFruit] = useState<FruitData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<FruitData['type'] | 'all'>('all');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [calculationMode, setCalculationMode] = useState<'normal' | 'combinations'>('normal');
  const [combinationResults, setCombinationResults] = useState<{ fruits: FruitData[], count: number[] }[]>([]);
  
  const allFruits = useMemo(() => getAllFruitsSortedByValue(), []);
  
  const filteredFruits = useMemo(() => {
    let filtered = [...allFruits];
    
    if (filterType !== 'all') {
      filtered = filtered.filter(fruit => fruit.type === filterType);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(fruit => 
        fruit.name.toLowerCase().includes(query) || 
        fruit.description.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [allFruits, filterType, searchQuery]);
  
  const totalValue = useMemo(() => {
    return selectedFruits.reduce((sum, item) => {
      const fruitValue = item.fruit.value;
      return sum + (item.awakened ? fruitValue * 1.2 : fruitValue);
    }, 0);
  }, [selectedFruits]);
  
  const toggleFilterDropdown = () => {
    setIsFilterDropdownOpen(!isFilterDropdownOpen);
  };
  
  const handleFruitClick = (fruit: FruitData) => {
    setSelectedFruits([...selectedFruits, { fruit, awakened: false }]);
  };
  
  const handleTargetFruitClick = (fruit: FruitData) => {
    setTargetFruit(fruit);
    
    if (calculationMode === 'combinations') {
      const combinations = findFruitCombinations(
        fruit.value,
        allFruits,
        3
      );
      setCombinationResults(combinations);
    }
  };
  
  const handleRemoveFruit = (index: number) => {
    const newSelected = [...selectedFruits];
    newSelected.splice(index, 1);
    setSelectedFruits(newSelected);
  };
  
  const toggleAwakened = (index: number) => {
    const newSelected = [...selectedFruits];
    newSelected[index].awakened = !newSelected[index].awakened;
    setSelectedFruits(newSelected);
  };
  
  const resetCalculator = () => {
    setSelectedFruits([]);
    setTargetFruit(null);
    setCombinationResults([]);
  };
  
  return (
    <div className="container mx-auto px-4 py-8 mt-16 max-w-7xl animate-fade-in">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold mb-2">Blox Fruits Value Calculator</h1>
          <p className="text-gray-400">Calculate, compare, and find the best trades for your Blox Fruits.</p>
        </div>
        
        <div className="flex space-x-4">
          <button 
            onClick={() => setCalculationMode('normal')}
            className={cn(
              "px-4 py-2 rounded-full transition-all",
              calculationMode === 'normal' 
                ? "bg-blue-600 text-white" 
                : "bg-gray-800 text-gray-200 hover:bg-gray-700"
            )}
          >
            <span className="flex items-center space-x-2">
              <CalculatorIcon size={18} />
              <span>Standard</span>
            </span>
          </button>
          
          <button 
            onClick={() => setCalculationMode('combinations')}
            className={cn(
              "px-4 py-2 rounded-full transition-all",
              calculationMode === 'combinations' 
                ? "bg-blue-600 text-white" 
                : "bg-gray-800 text-gray-200 hover:bg-gray-700"
            )}
          >
            <span className="flex items-center space-x-2">
              <ArrowLeftRight size={18} />
              <span>Find Combinations</span>
            </span>
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column - Fruits Selection */}
        <div className="lg:col-span-5">
          <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-white">
                {calculationMode === 'normal' 
                  ? 'Select Fruits to Calculate Value' 
                  : 'Select Target Fruit'}
              </h2>
              
              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mb-6">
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
                    onClick={toggleFilterDropdown}
                    className="w-full sm:w-auto flex items-center justify-between space-x-2 px-4 py-2 rounded-full border border-gray-700 bg-gray-800 text-white hover:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <Filter size={16} />
                    <span>{filterType === 'all' ? 'All Types' : filterType}</span>
                    <ChevronDown size={16} />
                  </button>
                  
                  {isFilterDropdownOpen && (
                    <div className="absolute z-10 mt-2 w-full bg-gray-800 rounded-xl shadow-lg border border-gray-700 py-1 animate-fade-in">
                      <button 
                        onClick={() => {
                          setFilterType('all');
                          setIsFilterDropdownOpen(false);
                        }}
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
                          onClick={() => {
                            setFilterType(type);
                            setIsFilterDropdownOpen(false);
                          }}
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
              
              {/* Fruits Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2">
                {filteredFruits.map(fruit => (
                  <FruitCard 
                    key={fruit.id} 
                    fruit={fruit} 
                    onClick={calculationMode === 'normal' 
                      ? () => handleFruitClick(fruit)
                      : () => handleTargetFruitClick(fruit)
                    }
                    selected={calculationMode === 'combinations' && targetFruit?.id === fruit.id}
                  />
                ))}
                
                {filteredFruits.length === 0 && (
                  <div className="col-span-3 py-6 text-center text-gray-400">
                    No fruits found matching your search.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Calculator Results */}
        <div className="lg:col-span-7">
          {calculationMode === 'normal' ? (
            <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-white">Selected Fruits</h2>
                  
                  {selectedFruits.length > 0 && (
                    <button
                      onClick={resetCalculator}
                      className="flex items-center space-x-1 text-sm text-gray-400 hover:text-red-400 transition-colors"
                    >
                      <RefreshCw size={16} />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
                
                {selectedFruits.length > 0 ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedFruits.map((item, index) => (
                        <div key={index} className="relative bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-sm">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium text-white">{item.fruit.name}</h3>
                            <button
                              onClick={() => handleRemoveFruit(index)}
                              className="text-gray-400 hover:text-red-400 transition-colors"
                            >
                              <MinusCircle size={18} />
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <p className="text-blue-400 font-mono font-medium">
                              {formatValue(item.awakened ? item.fruit.value * 1.2 : item.fruit.value)}
                            </p>
                            
                            <button
                              onClick={() => toggleAwakened(index)}
                              className={cn(
                                "px-2 py-1 rounded-full text-xs font-medium transition-colors",
                                item.awakened 
                                  ? "bg-yellow-900 text-yellow-300" 
                                  : "bg-gray-700 text-gray-300"
                              )}
                            >
                              {item.awakened ? "Awakened" : "Regular"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-blue-900/30 rounded-xl p-6 border border-blue-800">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-white">Total Value:</h3>
                        <p className="text-2xl font-bold text-blue-300 font-mono">
                          {formatValue(totalValue)}
                        </p>
                      </div>
                      
                      <p className="text-sm text-gray-400 mt-2">
                        This is the combined value of all your selected fruits.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center text-gray-400">
                    <p>Select fruits from the list to calculate their total value.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-gray-900 rounded-2xl shadow-sm border border-gray-800 overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-white">Fruit Combinations</h2>
                  
                  {targetFruit && (
                    <button
                      onClick={resetCalculator}
                      className="flex items-center space-x-1 text-sm text-gray-400 hover:text-red-400 transition-colors"
                    >
                      <RefreshCw size={16} />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
                
                {targetFruit ? (
                  <div className="space-y-6">
                    <div className="bg-blue-900/30 rounded-xl p-4 flex items-center justify-between border border-blue-800">
                      <div>
                        <p className="text-sm text-gray-400">Target Fruit:</p>
                        <h3 className="font-semibold text-lg text-white">{targetFruit.name}</h3>
                      </div>
                      <p className="text-xl font-bold text-blue-300 font-mono">
                        {formatValue(targetFruit.value)}
                      </p>
                    </div>
                    
                    <h3 className="font-semibold text-lg text-white">Possible Combinations:</h3>
                    
                    {combinationResults.length > 0 ? (
                      <div className="space-y-4">
                        {combinationResults.map((result, resultIndex) => (
                          <div key={resultIndex} className="bg-gray-800 rounded-xl border border-gray-700 p-4 shadow-sm">
                            <h4 className="font-medium mb-3 text-white">Combination {resultIndex + 1}:</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                              {result.fruits.map((fruit, fruitIndex) => (
                                <FruitCard
                                  key={fruitIndex}
                                  fruit={fruit}
                                  count={result.count[fruitIndex]}
                                />
                              ))}
                            </div>
                            <div className="mt-4 text-right">
                              <p className="text-sm text-gray-400">Total Value:</p>
                              <p className="text-lg font-semibold text-blue-300 font-mono">
                                {formatValue(result.fruits.reduce((sum, fruit, idx) => 
                                  sum + (fruit.value * result.count[idx]), 0))}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-6 text-center text-gray-400">
                        <p>No exact combinations found. Try a different target fruit.</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-10 text-center text-gray-400">
                    <p>Select a target fruit to find possible combinations.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
