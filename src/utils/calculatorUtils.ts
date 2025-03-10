
import { FruitData, fruitRarityValues, fruitsData } from './fruitData';

// Calculate the awakening value bonus (usually 20% more)
export const calculateAwakeningBonus = (fruit: FruitData): number => {
  return fruit.awakened ? fruit.value * 0.2 : 0;
};

// Calculate total fruit value including any modifiers
export const calculateTotalValue = (fruit: FruitData): number => {
  const awakeningBonus = calculateAwakeningBonus(fruit);
  return fruit.value + awakeningBonus;
};

// Format currency values for display
export const formatValue = (value: number): string => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(2)}M`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
};

// Calculate how many of one fruit equals the value of another
export const calculateFruitEquivalent = (targetFruit: FruitData, sourceFruit: FruitData): number => {
  const targetValue = calculateTotalValue(targetFruit);
  const sourceValue = calculateTotalValue(sourceFruit);
  
  return targetValue / sourceValue;
};

// Find fruits that can be combined to reach a target value
export const findFruitCombinations = (
  targetValue: number,
  availableFruits: FruitData[],
  maxCombinationSize = 3
): { fruits: FruitData[], count: number[] }[] => {
  const results: { fruits: FruitData[], count: number[] }[] = [];
  
  // Sort fruits by value in descending order for efficiency
  const sortedFruits = [...availableFruits].sort((a, b) => b.value - a.value);
  
  // Helper function to find combinations recursively
  const findCombinations = (
    remainingValue: number,
    currentCombination: FruitData[],
    currentCounts: number[],
    startIndex: number
  ) => {
    // Base case: perfect match
    if (remainingValue === 0) {
      results.push({ 
        fruits: [...currentCombination], 
        count: [...currentCounts] 
      });
      return;
    }
    
    // Base case: too many fruits or value too small
    if (currentCombination.length >= maxCombinationSize || remainingValue < 0) {
      return;
    }
    
    for (let i = startIndex; i < sortedFruits.length; i++) {
      const fruit = sortedFruits[i];
      const fruitValue = calculateTotalValue(fruit);
      
      // Skip if this fruit's value is too high
      if (fruitValue > remainingValue) {
        continue;
      }
      
      // Try adding this fruit
      currentCombination.push(fruit);
      currentCounts.push(1);
      
      // Recursive call with updated remaining value
      findCombinations(
        remainingValue - fruitValue,
        currentCombination,
        currentCounts,
        i // Can reuse the same fruit
      );
      
      // Try adding more of the same fruit
      let count = 2;
      while (fruitValue * count <= remainingValue && count <= 5) {
        currentCounts[currentCounts.length - 1] = count;
        findCombinations(
          remainingValue - (fruitValue * count),
          currentCombination,
          currentCounts,
          i + 1 // Move to next fruit
        );
        count++;
      }
      
      // Backtrack
      currentCombination.pop();
      currentCounts.pop();
    }
  };
  
  // Start the recursive search
  findCombinations(targetValue, [], [], 0);
  
  return results.slice(0, 5); // Limit to top 5 combinations
};

// Find good fruits to trade for a given fruit
export const findGoodTradeOptions = (fruit: FruitData): FruitData[] => {
  const fruitValue = calculateTotalValue(fruit);
  // Find fruits with value at least 10% more than the given fruit
  return fruitsData.filter(f => {
    const targetValue = calculateTotalValue(f);
    return targetValue > fruitValue * 1.1;
  }).sort((a, b) => calculateTotalValue(a) - calculateTotalValue(b)).slice(0, 5);
};

// Calculate a fruit's rarity-adjusted value (useful for comparing across rarities)
export const calculateRarityAdjustedValue = (fruit: FruitData): number => {
  const rarityMultiplier = fruitRarityValues[fruit.type];
  return fruit.value / rarityMultiplier;
};
