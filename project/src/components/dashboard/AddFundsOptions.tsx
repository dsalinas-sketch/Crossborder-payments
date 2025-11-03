import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import USBankTransferFlow from '../USBankTransferFlow';
import CanadaPaymentFlow from '../CanadaPaymentFlow';
import MexicoPaymentFlow from '../MexicoPaymentFlow';

interface AddFundsOptionsProps {
  onClose: () => void;
}

const AddFundsOptions: React.FC<AddFundsOptionsProps> = ({ onClose }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFlow, setShowFlow] = useState<string | null>(null);

  if (showFlow === 'us-bank') {
    return <USBankTransferFlow onBack={() => setShowFlow(null)} isAddFunds={true} />;
  }

  if (showFlow === 'canada-bank') {
    return <CanadaPaymentFlow onBack={() => setShowFlow(null)} isAddFunds={true} />;
  }

  if (showFlow === 'mexico-bank') {
    return <MexicoPaymentFlow onBack={() => setShowFlow(null)} isAddFunds={true} />;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Add Funds</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div>
          <button
            className="w-full flex items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            onClick={() => {
              setSelectedOption('us-bank');
              setShowFlow('us-bank');
            }}
          >
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
              <Building2 size={24} className="text-gray-700" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-gray-900">Bank Transfer</h3>
              <p className="text-sm text-gray-500">In 0-1 days with a Bank Transfer</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddFundsOptions;