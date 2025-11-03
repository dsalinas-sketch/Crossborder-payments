import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import VerificationSuccess from './VerificationSuccess';

interface BusinessReviewProps {
  onBack: () => void;
}

const BusinessReview: React.FC<BusinessReviewProps> = ({ onBack }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  
  const businessDetails = {
    country: 'United States of America',
    countryFlag: '🇺🇸',
    legalEntityName: 'Acme Corporation',
    ein: '84-2356789',
    address: '123 Innovation Drive, Suite 500, San Francisco, CA 94105, United States of America',
    stateOfIncorporation: 'Delaware',
    formationDate: '2023-06-15'
  };

  if (showSuccess) {
    return <VerificationSuccess />;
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

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Review your information</h2>
          
          <p className="text-gray-600 mb-8">
            Take a moment to review your details below before submitting your verification.
          </p>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-8">Your business details</h3>

            <div className="space-y-8">
              <div>
                <h4 className="text-gray-900 font-medium mb-2">Business registration country or region</h4>
                <div className="flex items-center">
                  <span className="text-2xl mr-2">{businessDetails.countryFlag}</span>
                  <span className="text-gray-600">{businessDetails.country}</span>
                </div>
              </div>

              <div>
                <h4 className="text-gray-900 font-medium mb-2">Legal entity name</h4>
                <p className="text-gray-600">{businessDetails.legalEntityName}</p>
              </div>

              <div>
                <h4 className="text-gray-900 font-medium mb-2">EIN</h4>
                <p className="text-gray-600">{businessDetails.ein}</p>
              </div>

              <div>
                <h4 className="text-gray-900 font-medium mb-2">Principal place of business address</h4>
                <p className="text-gray-600">{businessDetails.address}</p>
              </div>

              <div>
                <h4 className="text-gray-900 font-medium mb-2">State of incorporation</h4>
                <p className="text-gray-600">{businessDetails.stateOfIncorporation}</p>
              </div>

              <div>
                <h4 className="text-gray-900 font-medium mb-2">Formation date</h4>
                <p className="text-gray-600">{businessDetails.formationDate}</p>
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
              onClick={() => setShowSuccess(true)}
              className="px-8 py-4 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Submit for verification
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessReview;