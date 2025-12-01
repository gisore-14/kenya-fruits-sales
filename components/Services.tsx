import React from 'react';
import { Truck, Store, Gift, Building2, Clock, CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Home Delivery",
      icon: <Truck className="w-8 h-8 text-green-600" />,
      description: "Fresh fruits delivered to your doorstep within Nairobi and surrounding environs.",
      details: ["Same-day delivery for Nairobi orders", "Real-time tracking", "Freshness guaranteed upon arrival"]
    },
    {
      title: "Wholesale Supply",
      icon: <Store className="w-8 h-8 text-blue-600" />,
      description: "Reliable bulk supply for Supermarkets, Hotels, and Restaurants.",
      details: ["Competitive wholesale pricing", "Consistent supply chain", "Quality assurance checks"]
    },
    {
      title: "Gift Baskets & Packages",
      icon: <Gift className="w-8 h-8 text-purple-600" />,
      description: "Beautifully curated fruit baskets for special occasions and holidays.",
      details: ["Customizable contents", "Elegant packaging", "Perfect for health-conscious gifts"]
    },
    {
      title: "Corporate Supplies",
      icon: <Building2 className="w-8 h-8 text-orange-600" />,
      description: "Daily or weekly fruit supplies for office pantries and corporate events.",
      details: ["Monthly billing options", "Variety rotation", "Boost employee wellness"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">Our Services</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          From individual households in Nairobi to large hotel chains across East Africa, 
          we ensure premium quality fruits are available when you need them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-gray-50 rounded-xl mr-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
            </div>
            <p className="text-gray-600 mb-6">{service.description}</p>
            <ul className="space-y-2">
              {service.details.map((detail, dIdx) => (
                <li key={dIdx} className="flex items-center text-sm text-gray-500">
                  <CheckCircle2 size={16} className="mr-2 text-green-500" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-green-600 rounded-3xl p-8 sm:p-12 text-white overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8">
            <h3 className="text-2xl font-bold mb-2 flex items-center">
              <Clock className="mr-2" /> Availability & Delivery Zones
            </h3>
            <p className="text-green-100 max-w-xl">
              We operate 24/7 online. Physical deliveries are dispatched from our Nairobi CBD hub from 6:00 AM to 8:00 PM.
              <br /><br />
              <strong>Nairobi & Environs:</strong> Same-day delivery (< 24 hrs).
              <br />
              <strong>Upcountry & East Africa:</strong> Scheduled logistics via our refrigerated fleet.
            </p>
          </div>
          <button className="bg-white text-green-700 hover:bg-green-50 px-8 py-3 rounded-full font-bold shadow-lg transition-colors whitespace-nowrap">
            Schedule Delivery
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;