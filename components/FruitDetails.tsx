import React, { useEffect, useState } from 'react';
import { Fruit } from '../types';
import { getFruitMarketInsight } from '../services/geminiService';
import { ArrowLeft, BrainCircuit, Truck, Calendar, ShoppingCart, Loader2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface FruitDetailsProps {
  fruit: Fruit;
  onBack: () => void;
}

const FruitDetails: React.FC<FruitDetailsProps> = ({ fruit, onBack }) => {
  const [insight, setInsight] = useState<{ insight: string; recommendation: string } | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchInsight = async () => {
      setLoadingAi(true);
      const data = await getFruitMarketInsight(fruit);
      if (mounted) {
        setInsight(data);
        setLoadingAi(false);
      }
    };
    fetchInsight();
    return () => { mounted = false; };
  }, [fruit]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-gray-600 hover:text-green-600 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Marketplace
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Image & Key Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <img src={fruit.imageUrl} alt={fruit.name} className="w-full h-64 object-cover" />
            <div className="p-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{fruit.name}</h1>
              <p className="text-gray-600 mb-4">{fruit.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-500 block text-xs uppercase tracking-wide">Avg Price</span>
                  <span className="font-bold text-xl text-green-700">{fruit.currentPrice} KES</span>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <span className="text-gray-500 block text-xs uppercase tracking-wide">Stock</span>
                  <span className="font-bold text-xl text-blue-700">{fruit.stockLevel}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Truck size={18} className="mr-2 text-green-600" /> Supply Logistics
            </h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between">
                <span>Source Counties:</span>
                <span className="font-medium text-gray-900 text-right">{fruit.primaryCounties.join(', ')}</span>
              </li>
              <li className="flex justify-between">
                <span>Seasonality:</span>
                <span className="font-medium text-gray-900 text-right">{fruit.seasonality}</span>
              </li>
              <li className="flex justify-between">
                <span>Export Ready:</span>
                <span className="font-medium text-green-600 text-right">Yes (EAC Certified)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle/Right Col: Analysis & Charts */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* AI Insight Card */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <BrainCircuit size={100} />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-lg font-bold text-indigo-900 flex items-center mb-4">
                <BrainCircuit size={20} className="mr-2 text-indigo-600" />
                Gemini Market Intelligence
              </h2>
              
              {loadingAi ? (
                <div className="flex items-center space-x-2 text-indigo-600 py-4">
                  <Loader2 className="animate-spin" />
                  <span>Analyzing Kenyan market data...</span>
                </div>
              ) : insight ? (
                <div className="space-y-4">
                  <p className="text-indigo-800 leading-relaxed font-medium">
                    "{insight.insight}"
                  </p>
                  <div className="flex items-center mt-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider mr-2">Recommendation:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      insight.recommendation.toLowerCase().includes('buy') ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'
                    }`}>
                      {insight.recommendation}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-red-500">Failed to load insights.</p>
              )}
            </div>
          </div>

          {/* Price Chart */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-900 flex items-center">
                <Calendar size={18} className="mr-2 text-gray-500" />
                7-Day Price History (Nairobi Wholesale)
              </h3>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fruit.priceHistory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    labelStyle={{color: '#6b7280', fontSize: '12px'}}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#16a34a" 
                    strokeWidth={3} 
                    dot={{fill: '#16a34a', r: 4, strokeWidth: 2, stroke: '#fff'}} 
                    activeDot={{r: 6}}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Action Area */}
          <div className="bg-green-50 rounded-2xl border border-green-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-green-900">Ready to Source?</h3>
              <p className="text-green-700 text-sm">Direct connection to farmers in {fruit.primaryCounties[0]}.</p>
            </div>
            <button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold shadow-lg shadow-green-200 transition-all flex items-center justify-center">
              <ShoppingCart size={18} className="mr-2" />
              Place Wholesale Order
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FruitDetails;