import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "Health Benefits of Eating Fruits Daily",
      excerpt: "Discover why incorporating local Kenyan fruits like Papaya and Mango into your diet can boost immunity and energy levels.",
      category: "Health",
      date: "Oct 24, 2023",
      image: "https://picsum.photos/400/250?random=10"
    },
    {
      id: 2,
      title: "Top 5 Kenyan Fruits for Weight Loss",
      excerpt: "Looking to shed some kilos? Find out how Watermelon and Passion fruit can help manage weight effectively naturally.",
      category: "Wellness",
      date: "Oct 20, 2023",
      image: "https://picsum.photos/400/250?random=11"
    },
    {
      id: 3,
      title: "Seasonal Fruits Calendar in Kenya",
      excerpt: "A comprehensive guide on what's in season. Know when to buy Avocado, Mangoes, and Oranges for the best price and taste.",
      category: "Market Guide",
      date: "Oct 15, 2023",
      image: "https://picsum.photos/400/250?random=12"
    },
    {
      id: 4,
      title: "How to Select Ripe Fruits Every Time",
      excerpt: "Stop guessing! Expert tips on picking the perfect Pineapple and sweet Bananas from the market.",
      category: "Tips & Tricks",
      date: "Oct 10, 2023",
      image: "https://picsum.photos/400/250?random=13"
    },
    {
      id: 5,
      title: "From Farm to Fork: How We Deliver",
      excerpt: "An inside look at our logistics chain connecting farmers in Meru and Kisii directly to your kitchen in Nairobi.",
      category: "Logistics",
      date: "Oct 05, 2023",
      image: "https://picsum.photos/400/250?random=14"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">FruitsKenya Blog</h2>
        <p className="text-gray-600">Expert advice, market trends, and health tips from the fruit experts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
            <div className="h-48 overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <div className="flex items-center text-xs text-gray-400 mb-3 space-x-4">
                <span className="flex items-center"><Calendar size={12} className="mr-1" /> {post.date}</span>
                <span className="text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">{post.category}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">{post.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
              <button className="text-green-600 text-sm font-bold flex items-center hover:underline">
                Read Article <ArrowRight size={14} className="ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;