import React from 'react';
import { Building2, ArrowLeft, Copy, CheckCircle2 } from 'lucide-react';

interface SEPAInstantPaymentFlowProps {
  onBack: () => void;
}

const SEPAInstantPaymentFlow: React.FC<SEPAInstantPaymentFlowProps> = ({ onBack }) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  // Exchange rate for EUR
  const exchangeRate = 1.140051; // 1 EUR = 1.140051 USD
  const usdAmount = 11200;
  const eurAmount = (usdAmount / exchangeRate).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const paymentDetails = {
    recipientName: 'Demo Store',
    iban: '123456789',
    referenceCode: 'F872352'
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Building2 size={28} className="text-[#1a365d]" />
            <span className="text-2xl font-bold text-[#1a365d] ml-2">paystand</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-6">
          <button onClick={onBack} className="hover:text-blue-600 transition-colors">
            PAYMENT METHOD
          </button>
          <span>›</span>
          <span className="text-blue-600">PAY</span>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">SEPA Instant Payment Details</h2>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-gray-600">Recipient's Name</span>
                <p className="font-medium">{paymentDetails.recipientName}</p>
              </div>
              <button
                onClick={() => handleCopy(paymentDetails.recipientName, 'name')}
                className="text-blue-600 hover:text-blue-700"
              >
                {copied === 'name' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <span className="text-gray-600">Recipient's IBAN</span>
                <p className="font-medium">{paymentDetails.iban}</p>
              </div>
              <button
                onClick={() => handleCopy(paymentDetails.iban, 'iban')}
                className="text-blue-600 hover:text-blue-700"
              >
                {copied === 'iban' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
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

          <div className="mt-8">
            <button
              onClick={onBack}
              className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Done
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-700 text-sm">
              Please ensure to include the reference code when making your SEPA Instant transfer. This helps us match your payment correctly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEPAInstantPaymentFlow;