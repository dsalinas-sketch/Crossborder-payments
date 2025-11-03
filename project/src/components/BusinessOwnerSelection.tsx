import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import BusinessOwnerVerification from './BusinessOwnerVerification';

interface BusinessOwnerSelectionProps {
  onBack: () => void;
}

const BusinessOwnerSelection: React.FC<BusinessOwnerSelectionProps> = ({ onBack }) => {
  const [selectedOption, setSelectedOption] = useState<'owner' | 'none' | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showVerification, setShowVerification] = useState(false);

  const handleConfirm = () => {
    if (selectedOption === 'none' && !isAuthorized) return;
    setShowVerification(true);
  };

  if (showVerification) {
    return <BusinessOwnerVerification onBack={() => setShowVerification(false)} />;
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
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Which of the following individuals are you?
            </h2>

            <div className="space-y-4">
              <button
                onClick={() => setSelectedOption('owner')}
                className={`w-full text-left p-4 border rounded-lg transition-colors ${
                  selectedOption === 'owner'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">John Smith</h3>
                    <p className="text-gray-600">Beneficial owner & Controlling person</p>
                  </div>
                  <div className="relative">
                    <input
                      type="radio"
                      checked={selectedOption === 'owner'}
                      onChange={() => {}}
                      className="w-5 h-5 border-2 border-gray-300 rounded-full appearance-none checked:border-blue-500 checked:bg-white"
                    />
                    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${
                      selectedOption === 'owner' ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setSelectedOption('none')}
                className={`w-full text-left p-4 border rounded-lg transition-colors ${
                  selectedOption === 'none'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium text-gray-900">None of the above</div>
                  <div className="relative">
                    <input
                      type="radio"
                      checked={selectedOption === 'none'}
                      onChange={() => {}}
                      className="w-5 h-5 border-2 border-gray-300 rounded-full appearance-none checked:border-blue-500 checked:bg-white"
                    />
                    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${
                      selectedOption === 'none' ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {selectedOption === 'none' && (
              <div className="mt-6">
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={isAuthorized}
                    onChange={(e) => setIsAuthorized(e.target.checked)}
                    className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">
                    I declare that I have been authorized to act on behalf of MD STAR PTY LTD and will be
                    able to verify my authority upon account opening.
                  </span>
                </label>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <button 
              onClick={onBack}
              className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back
            </button>
            <button 
              onClick={handleConfirm}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                (selectedOption === 'owner' || (selectedOption === 'none' && isAuthorized))
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!(selectedOption === 'owner' || (selectedOption === 'none' && isAuthorized))}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessOwnerSelection;