import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import BusinessLocations from './BusinessLocations';

interface BusinessMonthlyVolumeProps {
  onBack: () => void;
}

const BusinessMonthlyVolume: React.FC<BusinessMonthlyVolumeProps> = ({ onBack }) => {
  const [selectedRevenue, setSelectedRevenue] = useState<string>('');
  const [showLocations, setShowLocations] = useState(false);

  const revenueRanges = [
    'Less than 50,000 USD',
    '50,000 to 100,000 USD',
    '100,000 to 250,000 USD',
    '250,000 to 500,000 USD',
    '500,000 to 1,000,000 USD',
    '1,000,000 to 5,000,000 USD',
    'Over 5,000,000 USD'
  ];

  if (showLocations) {
    return <BusinessLocations onBack={() => setShowLocations(false)} />;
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
                Select your monthly revenue / turnover
              </h2>
            </div>

            <div className="space-y-4">
              {revenueRanges.map((range) => (
                <label
                  key={range}
                  className={`flex items-center justify-between w-full p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedRevenue === range
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-gray-900">{range}</span>
                  <div className="relative">
                    <input
                      type="radio"
                      name="revenue"
                      value={range}
                      checked={selectedRevenue === range}
                      onChange={(e) => setSelectedRevenue(e.target.value)}
                      className="w-5 h-5 border-2 border-gray-300 rounded-full appearance-none checked:border-blue-500 checked:bg-white transition-colors cursor-pointer"
                    />
                    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${
                      selectedRevenue === range ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                    </div>
                  </div>
                </label>
              ))}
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
              onClick={() => setShowLocations(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                selectedRevenue
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!selectedRevenue}
            >
              Save & Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessMonthlyVolume;