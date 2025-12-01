import React from 'react';
import { Fruit } from '../types';
import { ArrowUpRight, ArrowDownRight, MapPin, Scale } from 'lucide-react';

interface FruitCardProps {
  fruit: Fruit;
  onClick: (fruit: Fruit) => void;
}

const FruitCard: React.FC<FruitCardProps> = ({ fruit, onClick }) => {
  const isUp = fruit.trend === 'up';
  const isDown = fruit.trend === 'down';

  return (
    <div 
      onClick={() => onClick(fruit)}
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={fruit.imageUrl} 
          alt={fruit.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-gray-800 shadow-sm flex items-center gap-1">
          <Scale size={12} className="text-green-600" />
          Stock: {fruit.stockLevel}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-gray-800">{fruit.name}</h3>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <MapPin size={12} className="mr-1" />
              {fruit.primaryCounties.slice(0, 2).join(', ')}
              {fruit.primaryCounties.length > 2 && '...'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-gray-900">{fruit.currentPrice} <span className="text-xs font-normal text-gray-500">KES/kg</span></div>
            <div className={`text-xs flex items-center justify-end ${isUp ? 'text-green-600' : isDown ? 'text-red-600' : 'text-gray-500'}`}>
              {isUp ? <ArrowUpRight size={14} /> : isDown ? <ArrowDownRight size={14} /> : null}
              {Math.abs(fruit.currentPrice - fruit.previousPrice)} KES
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">
                {fruit.category}
            </span>
            <span className="text-sm font-semibold text-green-600 group-hover:underline">
                View Analytics &rarr;
            </span>
        </div>
      </div>
    </div>
  );
};

export default FruitCard;