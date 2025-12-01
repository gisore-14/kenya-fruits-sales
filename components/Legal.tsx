import React from 'react';
import { ShieldCheck, Lock, FileText } from 'lucide-react';

const Legal: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-gray-700">
      
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
          <ShieldCheck className="mr-3 text-green-600" /> Privacy Policy
        </h1>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <p><strong>1. Data Protection:</strong> We value your privacy. Any personal information collected (Name, Phone, Location) is used strictly for delivery and order processing. We do not sell your data to third parties.</p>
          <p><strong>2. Payment Safety:</strong> All online payments are processed through secure, encrypted gateways (M-Pesa, Visa/Mastercard). We do not store your full card details or PINs.</p>
          <p><strong>3. Cookies:</strong> Our website uses minimal cookies to enhance your browsing experience and remember your cart items.</p>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
          <FileText className="mr-3 text-green-600" /> Terms of Service
        </h1>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <p><strong>1. Acceptance:</strong> By using FruitsKenya, you agree to these terms.</p>
          <p><strong>2. Delivery:</strong> We aim for same-day delivery within Nairobi CBD and environs. Upcountry orders may take 24-48 hours depending on logistics.</p>
          <p><strong>3. Returns & Refunds:</strong> Perishable goods must be inspected upon delivery. If fruits are damaged or over-ripe, please reject them at the point of delivery for a full refund or replacement. Complaints after 24 hours may not be honored due to the nature of fresh produce.</p>
          <p><strong>4. Pricing:</strong> Prices fluctuate daily based on market conditions. The price at the time of checkout is final.</p>
        </div>
      </div>

    </div>
  );
};

export default Legal;