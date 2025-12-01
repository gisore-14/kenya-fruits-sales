import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah Kamau",
      role: "Restaurant Owner, Westlands",
      text: "FruitsKenya has transformed how we source for our hotel. The wholesale prices are unbeatable and delivery is always on time.",
      rating: 5
    },
    {
      id: 2,
      name: "David Ochieng",
      role: "Verified Buyer",
      text: "I ordered a gift basket for my wife's birthday. It was delivered within 3 hours in Nairobi CBD. Very impressive service.",
      rating: 5
    },
    {
      id: 3,
      name: "Wanjiku Njoroge",
      role: "Home Baker",
      text: "The quality of Hass Avocados I get here is consistent. Much better than struggling at the open market.",
      rating: 4
    }
  ];

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <div className="w-20 h-1 bg-green-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map(review => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <Quote className="absolute top-6 right-6 text-gray-100 fill-current" size={48} />
              <div className="flex space-x-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-300"} />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 relative z-10">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-gray-900">{review.name}</h4>
                <p className="text-xs text-gray-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;