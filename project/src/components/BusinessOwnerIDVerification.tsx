import React, { useState } from 'react';
import { Building2, PencilLine } from 'lucide-react';
import BusinessOwnerVerification from './BusinessOwnerVerification';

interface BusinessOwnerIDVerificationProps {
  onBack: () => void;
}

interface OwnerVerification {
  id: string;
  name: string;
  role: string;
  status: 'pending' | 'submitted';
}

const BusinessOwnerIDVerification: React.FC<BusinessOwnerIDVerificationProps> = ({ onBack }) => {
  const [owners] = useState<OwnerVerification[]>([
    { id: '1', name: 'John Smith', role: 'Applicant', status: 'pending' },
    { id: '2', name: 'John Smith', role: 'Beneficial owner & Controlling person', status: 'pending' }
  ]);
  const [showVerification, setShowVerification] = useState(false);
  const [selectedOwner, setSelectedOwner] = useState<string | null>(null);

  const handleEditClick = (ownerId: string) => {
    setSelectedOwner(ownerId);
    setShowVerification(true);
  };

  if (showVerification && selectedOwner) {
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
            <h2 className="text-xl font-semibold text-gray-900 mb-4">ID verification</h2>
            
            <p className="text-gray-600 mb-8">
              Please submit the ID details of <span className="font-medium">all individuals</span> for verification. 
              If you need to change the list of individuals to be verified, please return to previous steps and 
              edit the list of business owners.
            </p>

            <div className="space-y-4">
              {owners.map(owner => (
                <div key={owner.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{owner.name}</h3>
                    <p className="text-gray-600">{owner.role}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      To be submitted
                    </span>
                    <button 
                      onClick={() => handleEditClick(owner.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <PencilLine size={20} />
                    </button>
                  </div>
                </div>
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
              className="px-8 py-4 bg-gray-200 text-gray-500 rounded-lg cursor-not-allowed font-medium"
              disabled
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessOwnerIDVerification;