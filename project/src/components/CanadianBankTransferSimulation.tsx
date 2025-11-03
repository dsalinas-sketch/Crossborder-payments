import React from 'react';
import { ArrowLeft } from 'lucide-react';
import CanadianTransferDetailsScreen from './CanadianTransferDetailsScreen';

interface CanadianBankTransferSimulationProps {
  onBack: () => void;
}

const CanadianBankTransferSimulation: React.FC<CanadianBankTransferSimulationProps> = ({ onBack }) => {
  // Calculate CAD amount based on USD amount and exchange rate
  const exchangeRate = 0.722581; // 1 CAD = 0.722581 USD
  const usdAmount = 11200;
  const cadAmount = (usdAmount / exchangeRate).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const [recipientName, setRecipientName] = React.useState('Demo Store');
  const [selectedBank, setSelectedBank] = React.useState('CITIBANK NA');
  const [accountNumber, setAccountNumber] = React.useState('234654321');
  const [transitNumber, setTransitNumber] = React.useState('123456789');
  const [showTransferDetails, setShowTransferDetails] = React.useState(false);

  if (showTransferDetails) {
    return <CanadianTransferDetailsScreen amount={cadAmount} onBack={() => setShowTransferDetails(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="max-w-lg mx-auto p-6">
        <div className="flex items-center mb-6">
          <button 
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-semibold ml-4">Enter Recipient's Details</h1>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg text-gray-500 mb-4">RECIPIENT'S ACCOUNT DETAILS</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-500 mb-1">Enter recipient's name</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Select Bank</label>
                <div className="flex items-center justify-between p-3 border-b border-gray-300">
                  <span>{selectedBank}</span>
                  <span className="text-gray-400">›</span>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Enter account no.</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Enter transit number</label>
                <input
                  type="text"
                  value={transitNumber}
                  onChange={(e) => setTransitNumber(e.target.value)}
                  className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button 
            onClick={() => setShowTransferDetails(true)}
            className="w-full bg-red-500 text-white py-4 rounded-lg hover:bg-red-600 transition-colors"
          >
            NEXT
          </button>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <p className="text-blue-700">
              Please ensure all bank details are correct before proceeding with the transfer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CanadianBankTransferSimulation;