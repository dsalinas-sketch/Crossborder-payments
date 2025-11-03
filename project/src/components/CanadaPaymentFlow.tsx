import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, ArrowLeft, Copy, CheckCircle2, AlertCircle, ChevronDown, Building2 } from 'lucide-react';
import CanadianBankTransferSimulation from './CanadianBankTransferSimulation';

interface CanadaPaymentFlowProps {
  onBack: () => void;
  isAddFunds?: boolean;
}

const CanadaPaymentFlow: React.FC<CanadaPaymentFlowProps> = ({ onBack, isAddFunds = false }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [copied, setCopied] = React.useState<string | null>(null);
  const [showSimulation, setShowSimulation] = React.useState(false);

  // Calculate date 4 hours from now in PDT
  const dueDate = new Date();
  dueDate.setHours(dueDate.getHours() + 4);
  const dueDateStr = dueDate.toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
    timeZoneName: 'short'
  });

  // Exchange rate for CAD
  const exchangeRate = 0.722581; // 1 CAD = 0.722581 USD
  const usdAmount = 11200;
  const cadAmount = (usdAmount / exchangeRate).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const paymentDetails = {
    amount: `${cadAmount} CAD`,
    dueDate: dueDateStr,
    transitNumber: '123456789',
    accountNumber: '234-65432-1',
    recipientName: 'Demo Store',
    referenceCode: 'F872352'
  };

  if (showSimulation) {
    return <CanadianBankTransferSimulation onBack={() => setShowSimulation(false)} isAddFunds={isAddFunds} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Building2 size={28} className="text-[#1a365d]" />
            <span className="text-2xl font-bold text-[#1a365d] ml-2">paystand</span>
          </div>
          {!isAddFunds && (
            <button 
              onClick={() => setShowSimulation(true)}
              className="flex items-center text-blue-600 hover:text-blue-700"
            >
              <span className="mr-2">Simulate Bank Transfer</span>
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-6">
          <button onClick={onBack} className="hover:text-blue-600 transition-colors">
            {isAddFunds ? 'ADD FUNDS' : 'PAYMENT METHOD'}
          </button>
          <span>›</span>
          <span className="text-blue-600">PAY</span>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Complete your payment by {dueDateStr}</h2>
          <p className="text-gray-600 mt-2">
            Make a bank transfer from your preferred Canadian bank using the following details.
            Your payment will be confirmed 1-2 working days after the transfer is completed.
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start">
          <CheckCircle2 className="text-green-500 mt-1 mr-3" size={20} />
          <div className="flex-1">
            <p className="text-gray-700">
              A copy of these transfer instructions has been sent to{' '}
              <span className="font-medium">john.smith@gmail.com</span>.
            </p>
          </div>
          <button className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">Dismiss</span>
            <Copy size={20} />
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Pay by bank transfer</h3>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              Awaiting your payment
            </span>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Amount to transfer</span>
              <span className="font-semibold">{paymentDetails.amount}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Payment due</span>
              <span className="font-semibold">{paymentDetails.dueDate}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-medium mb-4">Your unique transfer instructions for this payment</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Transit number</span>
                  <p className="font-medium">{paymentDetails.transitNumber}</p>
                </div>
                <button
                  onClick={() => handleCopy(paymentDetails.transitNumber, 'transit')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  {copied === 'transit' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Account number</span>
                  <p className="font-medium">{paymentDetails.accountNumber}</p>
                </div>
                <button
                  onClick={() => handleCopy(paymentDetails.accountNumber, 'account')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  {copied === 'account' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Recipient name</span>
                  <p className="font-medium">{paymentDetails.recipientName}</p>
                </div>
                <button
                  onClick={() => handleCopy(paymentDetails.recipientName, 'recipient')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  {copied === 'recipient' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Reference Code</span>
                  <div className="relative inline-block">
                    <p className="font-medium">{paymentDetails.referenceCode}</p>
                    <div className="absolute -inset-1 border-2 border-red-500 rounded-full pointer-events-none"></div>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(paymentDetails.referenceCode, 'reference')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  {copied === 'reference' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
              <Copy size={18} />
              Copy page link
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
              Save as PDF
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
              Send details
            </button>
          </div>
        </div>

        <div className="text-gray-600 text-sm">
          <p className="font-medium mb-2">International transfers via SWIFT are not supported.</p>
          <p>They will be automatically rejected, and you will be responsible for any fees incurred.</p>
        </div>

        <button className="w-full text-left text-blue-600 hover:text-blue-700 mt-4 flex items-center">
          <span className="mr-2">How to pay with Canadian bank transfer</span>
          <ChevronDown size={20} />
        </button>
      </div>
    </div>
  );
};

export default CanadaPaymentFlow;