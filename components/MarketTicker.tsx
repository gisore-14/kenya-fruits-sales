import React from 'react';
import { Fruit } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MarketTickerProps {
  fruits: Fruit[];
}

const MarketTicker: React.FC<MarketTickerProps> = ({ fruits }) => {
  return (
    <div className="bg-gray-900 text-white py-2 overflow-hidden whitespace-nowrap border-b border-green-600 relative z-40">
      <div className="inline-block animate-marquee">
        {fruits.concat(fruits).map((fruit, idx) => (
          <span key={`${fruit.id}-${idx}`} className="mx-6 text-sm font-medium inline-flex items-center">
            <span className="text-gray-400 mr-2">{fruit.name.toUpperCase()}</span>
            <span className="font-bold mr-1">{fruit.currentPrice} KES</span>
            {fruit.trend === 'up' && <TrendingUp size={14} className="text-green-400" />}
            {fruit.trend === 'down' && <TrendingDown size={14} className="text-red-400" />}
            {fruit.trend === 'stable' && <Minus size={14} className="text-gray-500" />}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarketTicker;