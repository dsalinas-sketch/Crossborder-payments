import React from 'react';
import { Building2, ArrowLeft, Copy, CheckCircle2 } from 'lucide-react';

interface InteracPaymentFlowProps {
  onBack: () => void;
}

const InteracPaymentFlow: React.FC<InteracPaymentFlowProps> = ({ onBack }) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  // Exchange rate for CAD
  const exchangeRate = 0.722581; // 1 CAD = 0.722581 USD
  const usdAmount = 11200;
  const cadAmount = (usdAmount / exchangeRate).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const paymentDetails = {
    amount: `${cadAmount} CAD`,
    email: 'dpacheco@paystand.com',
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
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Interac e-Transfer Payment Details</h2>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-gray-600">Amount</span>
                <p className="font-medium">{paymentDetails.amount}</p>
              </div>
              <button
                onClick={() => handleCopy(paymentDetails.amount, 'amount')}
                className="text-blue-600 hover:text-blue-700"
              >
                {copied === 'amount' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <span className="text-gray-600">Email Address</span>
                <p className="font-medium">{paymentDetails.email}</p>
              </div>
              <button
                onClick={() => handleCopy(paymentDetails.email, 'email')}
                className="text-blue-600 hover:text-blue-700"
              >
                {copied === 'email' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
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
              Please ensure to include the reference code when making your Interac e-Transfer. This helps us match your payment correctly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteracPaymentFlow;