import React, { useState } from 'react';
import { ChevronDown, Building2, X, ArrowLeft } from 'lucide-react';
import BusinessDetailsForm from './BusinessDetailsForm';

interface PaystandRegistrationProps {
  onBack: () => void;
}

const PaystandRegistration: React.FC<PaystandRegistrationProps> = ({ onBack }) => {
  const [selectedCountry, setSelectedCountry] = useState('United States of America');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showBusinessForm, setShowBusinessForm] = useState(false);

  const countries = [
    { name: 'United States of America', flag: '🇺🇸' },
    { name: 'Canada', flag: '🇨🇦' },
    { name: 'Mexico', flag: '🇲🇽' },
    { name: 'United Kingdom', flag: '🇬🇧' },
  ];

  if (showBusinessForm) {
    return <BusinessDetailsForm selectedCountry={selectedCountry} onBack={() => setShowBusinessForm(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen p-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Building2 size={32} className="text-[#1a365d] mr-2" />
              <span className="text-2xl font-bold text-[#1a365d]">paystand</span>
            </div>
            <button 
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} className="mr-2" />
              Return to Payment Method
            </button>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">Verify Your Account</h1>
          
          <p className="text-lg text-gray-600 mb-12">
            We're excited to have you on board. Help us understand and verify your business in order
            to activate your account.
          </p>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Business registered in</h2>
              <p className="text-gray-600 mb-4">
                Please make sure you have chosen the correct country or region where your
                business is registered. You will not be allowed to change it after you proceed.
              </p>

              <div className="relative">
                <button
                  className="w-full flex items-center justify-between p-4 border rounded-lg hover:border-gray-300 transition-colors"
                  onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">
                      {countries.find(c => c.name === selectedCountry)?.flag}
                    </span>
                    <span className="text-gray-900">{selectedCountry}</span>
                  </div>
                  <ChevronDown className="text-gray-400" />
                </button>

                {showCountryDropdown && (
                  <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {countries.map((country) => (
                      <button
                        key={country.name}
                        className="w-full flex items-center p-4 hover:bg-gray-50 transition-colors"
                        onClick={() => {
                          setSelectedCountry(country.name);
                          setShowCountryDropdown(false);
                        }}
                      >
                        <span className="text-2xl mr-3">{country.flag}</span>
                        <span className="text-gray-900">{country.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Upcoming steps</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Get started</h4>
                    <p className="text-gray-600">
                      Verify your business by providing the legal entity name, tax ID, and principal
                      place of business address.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Business profile</h4>
                    <p className="text-gray-600">
                      Provide details about your business on industry, product, website, monthly
                      turnover, and location.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Business owner</h4>
                    <p className="text-gray-600">
                      Confirm and verify your business owner(s) with their government-issued ID
                      details.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button 
              onClick={() => setShowConfirmation(true)}
              className="w-full bg-gray-800 text-white py-4 rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Get started
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-lg w-full mx-4">
            <div className="flex justify-end">
              <button onClick={() => setShowConfirmation(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Please confirm your business is registered in {selectedCountry}
            </h2>
            
            <p className="text-gray-600 mb-8">
              You will not be able to change your business registration country or region
              after this page.
            </p>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirmation(false);
                  setShowBusinessForm(true);
                }}
                className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaystandRegistration;