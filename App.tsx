import React, { useState, useEffect } from 'react';
import { getInitialFruits, simulatePriceUpdate } from './services/marketData';
import { Fruit, ViewState } from './types';
import MarketTicker from './components/MarketTicker';
import FruitCard from './components/FruitCard';
import FruitDetails from './components/FruitDetails';
import Services from './components/Services';
import Blog from './components/Blog';
import Legal from './components/Legal';
import Testimonials from './components/Testimonials';
import ChatWidget from './components/ChatWidget';
import { getGeneralMarketUpdate } from './services/geminiService';
import { Search, Menu, Leaf, BarChart3, Globe, Phone, Mail, MapPin } from 'lucide-react';

const App: React.FC = () => {
  const [fruits, setFruits] = useState<Fruit[]>(getInitialFruits());
  const [view, setView] = useState<ViewState>(ViewState.MARKETPLACE);
  const [selectedFruit, setSelectedFruit] = useState<Fruit | null>(null);
  const [marketHeadline, setMarketHeadline] = useState<string>("Loading market updates...");
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simulate Live Data
  useEffect(() => {
    const interval = setInterval(() => {
      setFruits(currentFruits => simulatePriceUpdate(currentFruits));
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Initial AI Headline
  useEffect(() => {
    getGeneralMarketUpdate().then(setMarketHeadline);
  }, []);

  const handleFruitClick = (fruit: Fruit) => {
    setSelectedFruit(fruit);
    setView(ViewState.DETAILS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedFruit(null);
    setView(ViewState.MARKETPLACE);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (newView: ViewState) => {
    setView(newView);
    setSelectedFruit(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredFruits = fruits.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.primaryCounties.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={() => navigateTo(ViewState.MARKETPLACE)}>
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-green-200">
                <Leaf className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">FruitsKenya</h1>
                <p className="text-[10px] text-green-600 font-bold tracking-widest uppercase">East Africa's Marketplace</p>
              </div>
            </div>

            <div className="hidden md:flex space-x-8">
              <button onClick={() => navigateTo(ViewState.MARKETPLACE)} className={`font-medium transition-colors ${view === ViewState.MARKETPLACE ? 'text-green-600' : 'text-gray-500 hover:text-green-600'}`}>Marketplace</button>
              <button onClick={() => navigateTo(ViewState.SERVICES)} className={`font-medium transition-colors ${view === ViewState.SERVICES ? 'text-green-600' : 'text-gray-500 hover:text-green-600'}`}>Services</button>
              <button onClick={() => navigateTo(ViewState.BLOG)} className={`font-medium transition-colors ${view === ViewState.BLOG ? 'text-green-600' : 'text-gray-500 hover:text-green-600'}`}>Blog</button>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="bg-gray-100 p-2 rounded-full text-gray-600 hover:bg-gray-200 transition-colors md:hidden"
              >
                <Menu size={20} />
              </button>
              <button className="hidden md:block bg-green-600 text-white px-5 py-2 rounded-full font-bold hover:bg-green-700 transition-colors shadow-md shadow-green-200 text-sm">
                Join Network
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 shadow-lg">
            <button onClick={() => navigateTo(ViewState.MARKETPLACE)} className="block w-full text-left font-medium text-gray-700 py-2">Marketplace</button>
            <button onClick={() => navigateTo(ViewState.SERVICES)} className="block w-full text-left font-medium text-gray-700 py-2">Services</button>
            <button onClick={() => navigateTo(ViewState.BLOG)} className="block w-full text-left font-medium text-gray-700 py-2">Blog</button>
          </div>
        )}
      </header>

      {/* Ticker */}
      <MarketTicker fruits={fruits} />

      {/* Main Content */}
      <main className="flex-grow">
        {view === ViewState.MARKETPLACE && (
          <>
            {/* Hero Section */}
            <div className="bg-white border-b border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
                <div className="text-center max-w-3xl mx-auto">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-6">
                    <Globe size={14} className="mr-2" />
                    Connecting 47 Counties to East Africa
                  </div>
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    Fresh Fruits, <span className="text-green-600">Live Prices</span>.
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    Direct access to premium fruits from Kenyan farmers. Real-time market analytics powered by Gemini AI to help you buy better.
                  </p>
                  
                  {/* Search Bar */}
                  <div className="relative max-w-xl mx-auto">
                    <input
                      type="text"
                      placeholder="Search fruits (e.g., Avocado) or counties..."
                      className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none shadow-sm text-lg transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  </div>
                  
                  <div className="mt-6 text-sm text-gray-500 animate-pulse">
                    <span className="font-bold text-green-600">Live Insight:</span> {marketHeadline}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Overview */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-xl shadow-lg shadow-gray-100 border border-gray-50 flex items-center transform hover:-translate-y-1 transition-transform">
                  <div className="p-3 bg-orange-100 rounded-lg mr-4">
                    <BarChart3 className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Daily Volume</p>
                    <p className="text-2xl font-bold text-gray-900">450 Tons</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg shadow-gray-100 border border-gray-50 flex items-center transform hover:-translate-y-1 transition-transform">
                  <div className="p-3 bg-blue-100 rounded-lg mr-4">
                    <Globe className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Counties Connected</p>
                    <p className="text-2xl font-bold text-gray-900">32 / 47</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg shadow-gray-100 border border-gray-50 flex items-center transform hover:-translate-y-1 transition-transform">
                  <div className="p-3 bg-green-100 rounded-lg mr-4">
                    <Leaf className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Farmers Network</p>
                    <p className="text-2xl font-bold text-gray-900">1,240+</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Listings Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <div className="flex justify-between items-end mb-8">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900">Current Market Listings</h3>
                    <p className="text-sm text-gray-500 mt-1">Live data sourced from major county depots</p>
                </div>
              </div>
              
              {filteredFruits.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredFruits.map(fruit => (
                    <FruitCard key={fruit.id} fruit={fruit} onClick={handleFruitClick} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                  <p className="text-gray-500 text-lg">No fruits found matching "{searchTerm}"</p>
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="mt-4 text-green-600 font-bold hover:underline"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>

            {/* Testimonials */}
            <Testimonials />
          </>
        )}

        {view === ViewState.DETAILS && selectedFruit && (
          <FruitDetails fruit={selectedFruit} onBack={handleBack} />
        )}

        {view === ViewState.SERVICES && <Services />}
        {view === ViewState.BLOG && <Blog />}
        {view === ViewState.LEGAL && <Legal />}
      </main>

      <ChatWidget />

      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4 cursor-pointer" onClick={() => navigateTo(ViewState.MARKETPLACE)}>
               <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center mr-2">
                <Leaf className="text-white" size={16} />
              </div>
              <span className="text-xl font-bold">FruitsKenya</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm mb-6">
              Empowering farmers in Meru, Makueni, and beyond with technology. We bridge the gap between rural harvest and urban demand across East Africa.
            </p>
            <div className="flex space-x-4">
               {/* Social placeholders */}
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
                  <span className="font-bold text-xs">FB</span>
               </div>
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
                  <span className="font-bold text-xs">IG</span>
               </div>
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors cursor-pointer">
                  <span className="font-bold text-xs">X</span>
               </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-green-500">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><button onClick={() => navigateTo(ViewState.MARKETPLACE)} className="hover:text-white transition-colors">Market Prices</button></li>
              <li><button onClick={() => navigateTo(ViewState.SERVICES)} className="hover:text-white transition-colors">Logistics & Delivery</button></li>
              <li><button onClick={() => navigateTo(ViewState.BLOG)} className="hover:text-white transition-colors">Farming Tips</button></li>
              <li><button onClick={() => navigateTo(ViewState.LEGAL)} className="hover:text-white transition-colors">Privacy & Terms</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-green-500">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start">
                 <MapPin size={16} className="mr-2 mt-0.5 flex-shrink-0" />
                 <span>Nairobi CBD, Kenya</span>
              </li>
              <li className="flex items-center">
                 <Phone size={16} className="mr-2 flex-shrink-0" />
                 <span>+254 759 530 642</span>
              </li>
              <li className="flex items-center">
                 <Mail size={16} className="mr-2 flex-shrink-0" />
                 <span>fruitske@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} FruitsKenya Ltd. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <button onClick={() => navigateTo(ViewState.LEGAL)} className="hover:text-white">Privacy Policy</button>
            <button onClick={() => navigateTo(ViewState.LEGAL)} className="hover:text-white">Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;