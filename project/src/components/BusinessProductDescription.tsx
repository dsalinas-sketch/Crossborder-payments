import React, { useState } from 'react';
import { Building2, Lightbulb } from 'lucide-react';
import BusinessWebsites from './BusinessWebsites';

interface BusinessProductDescriptionProps {
  onBack: () => void;
}

const BusinessProductDescription: React.FC<BusinessProductDescriptionProps> = ({ onBack }) => {
  const [description, setDescription] = useState('');
  const [showWebsites, setShowWebsites] = useState(false);

  if (showWebsites) {
    return <BusinessWebsites onBack={() => setShowWebsites(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen p-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center mb-8">
            <Building2 size={32} className="text-[#1a365d] mr-2" />
            <span className="text-2xl font-bold text-[#1a365d]">paystand</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">Verify Your Account</h1>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Describe the products or services you sell
              </h2>
              <p className="text-gray-600">
                Please describe your product offerings — this can include the products you sell on
                eCommerce marketplace platforms such as Amazon or Shopify, your offline retail store
                offerings, and any services that you provide to your customers.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-orange-100 rounded-full">
                    <Lightbulb className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Sample product description:
                    </h3>
                    <p className="text-gray-600">
                      We are an offline retail business, selling women's beauty products such as
                      lip balms and eyeshadow palettes.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter your product or service description"
                  className="w-full h-40 p-4 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center">
            <button 
              onClick={onBack}
              className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back
            </button>
            <button 
              onClick={() => setShowWebsites(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                description.trim()
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!description.trim()}
            >
              Save & Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProductDescription;