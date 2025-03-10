
import React from 'react';
import { FruitData, fruitRarityColors } from '@/utils/fruitData';
import { formatValue } from '@/utils/calculatorUtils';
import { cn } from '@/lib/utils';
import { Image } from 'lucide-react';

interface FruitCardProps {
  fruit: FruitData;
  onClick?: () => void;
  selected?: boolean;
  showDetails?: boolean;
  animate?: boolean;
  count?: number;
}

const FruitCard: React.FC<FruitCardProps> = ({ 
  fruit, 
  onClick, 
  selected = false, 
  showDetails = false, 
  animate = true,
  count
}) => {
  // Check if we have an image URL in the fruit data
  const hasImage = !!fruit.imageUrl;
  const placeholderImage = `https://placehold.co/200x200/333333/FFFFFF?text=${fruit.name}`;
  const imageUrl = hasImage ? fruit.imageUrl : placeholderImage;
  
  return (
    <div 
      className={cn(
        "bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm",
        selected ? "ring-2 ring-blue-500" : "ring-1 ring-black/5 dark:ring-white/10",
        onClick ? "cursor-pointer" : "",
        animate ? "transition-all duration-300" : "",
        "hover:shadow-md hover:-translate-y-1"
      )}
      onClick={onClick}
    >
      <div className="relative">
        <div className="aspect-square overflow-hidden bg-gray-50 dark:bg-gray-900">
          {hasImage && (
            <img 
              src={imageUrl} 
              alt={fruit.name} 
              className={cn(
                "w-full h-full object-contain p-4",
                animate ? "animate-float" : ""
              )}
              loading="lazy"
              onError={(e) => {
                // If image fails to load, replace with placeholder
                (e.target as HTMLImageElement).src = placeholderImage;
              }}
            />
          )}
          
          {!hasImage && (
            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
              <Image size={40} className="text-gray-400" />
            </div>
          )}
        </div>
        
        <div className={cn(
          "absolute top-3 right-3 rounded-full px-2 py-1 text-xs font-semibold",
          fruitRarityColors[fruit.type]
        )}>
          {fruit.type.charAt(0).toUpperCase() + fruit.type.slice(1)}
        </div>
        
        {fruit.awakened && (
          <div className="absolute top-3 left-3 bg-yellow-100 text-yellow-800 rounded-full px-2 py-1 text-xs font-semibold">
            Awakened
          </div>
        )}
        
        {count !== undefined && count > 1 && (
          <div className="absolute bottom-3 right-3 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
            x{count}
          </div>
        )}
      </div>
      
      <div className="p-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-lg text-gray-900 dark:text-white">{fruit.name}</h3>
          <div className="font-mono font-semibold text-blue-700 dark:text-blue-400">{formatValue(fruit.value)}</div>
        </div>
        
        {showDetails && (
          <div className="mt-3 text-sm text-gray-600 dark:text-gray-300 animate-fade-in">
            <p>{fruit.description}</p>
            {fruit.awakened && (
              <div className="mt-2 text-sm">
                <span className="font-semibold">Awakened Value:</span> {formatValue(fruit.value * 1.2)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FruitCard;
