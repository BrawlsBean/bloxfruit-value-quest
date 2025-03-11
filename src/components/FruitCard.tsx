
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
        "bg-gray-900 rounded-2xl overflow-hidden shadow-md border",
        selected 
          ? "ring-2 ring-blue-500 transform scale-105 z-10 shadow-xl border-blue-600" 
          : "ring-1 ring-white/10 border-gray-800",
        onClick ? "cursor-pointer" : "",
        animate ? "transition-all duration-300" : "",
        "hover:shadow-blue-900/30 hover:-translate-y-1"
      )}
      onClick={onClick}
    >
      <div className="relative">
        <div className="aspect-square overflow-hidden bg-black">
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
          "absolute top-3 right-3 rounded-full px-2 py-1 text-xs font-semibold shadow-md",
          fruitRarityColors[fruit.type]
        )}>
          {fruit.type.charAt(0).toUpperCase() + fruit.type.slice(1)}
        </div>
        
        {fruit.awakened && (
          <div className="absolute top-3 left-3 bg-yellow-900/80 text-yellow-300 rounded-full px-2 py-1 text-xs font-semibold shadow-md border border-yellow-700">
            Awakened
          </div>
        )}
        
        {count !== undefined && count > 1 && (
          <div className="absolute bottom-3 right-3 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-md border border-blue-500">
            x{count}
          </div>
        )}
      </div>
      
      <div className="p-4 bg-gray-900 text-white">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-lg text-white">{fruit.name}</h3>
          <div className="font-mono font-semibold text-blue-400">{formatValue(fruit.value)}</div>
        </div>
        
        {showDetails && (
          <div className="mt-3 text-sm text-gray-300 animate-fade-in">
            <p>{fruit.description}</p>
            {fruit.awakened && (
              <div className="mt-2 text-sm bg-gray-800 p-2 rounded-md border border-gray-700">
                <span className="font-semibold text-yellow-300">Awakened Value:</span> {formatValue(fruit.value * 1.2)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FruitCard;
