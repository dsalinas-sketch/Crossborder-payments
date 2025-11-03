import React, { useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';

interface CanadianPaymentConfirmationProps {
  onBack: () => void;
  amount: string;
}

const CanadianPaymentConfirmation: React.FC<CanadianPaymentConfirmationProps> = ({ onBack, amount }) => {
  const [showEmailConfirmation, setShowEmailConfirmation] = useState(false);

  if (showEmailConfirmation) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <div className="max-w-lg mx-auto p-6">
          <div className="flex items-center mb-6">
            <button 
              onClick={() => setShowEmailConfirmation(false)}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-semibold ml-4">Demo Store</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold">Demo Store - Canadian bank transfer payment received</h2>
            
            <p className="text-gray-600 mt-4">
              We have received your payment on Oct 1, 2024 10:52 AM (UTC-8). If you have any
              questions regarding the payment, please contact Demo Store at{' '}
              <a href="mailto:support@demostore.com" className="text-purple-600 hover:underline">
                support@demostore.com
              </a>.
            </p>

            <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-gray-600">Payment time</h3>
                  <p className="text-xl font-semibold">Oct 1, 2024 10:52 AM (UTC-8)</p>
                </div>
                
                <div>
                  <h3 className="text-gray-600">Amount received</h3>
                  <p className="text-xl font-semibold">{amount} CAD</p>
                </div>

                <div>
                  <h3 className="text-gray-600">Reference code</h3>
                  <p className="text-xl font-semibold">F872352</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500 mt-8 pt-8 border-t">
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-700">Demo Store</a>
              <a href="#" className="hover:text-gray-700">Help Centre</a>
              <a href="#" className="hover:text-gray-700">Terms</a>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-700">Facebook</a>
              <a href="#" className="hover:text-gray-700">Twitter</a>
              <a href="#" className="hover:text-gray-700">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    );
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
          <h1 className="text-2xl font-semibold ml-4">Demo Store</h1>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <img
              src="https://images.pexels.com/photos/1647932/pexels-photo-1647932.jpeg"
              alt="High five"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <h2 className="text-2xl font-bold text-center">Payment completed</h2>
          <p className="text-gray-600 mt-2">Thanks for your order!</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Pay by bank transfer</h3>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
              Succeeded
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Amount received</span>
              <span className="font-medium">{amount} CAD</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Payment time</span>
              <span className="font-medium">Oct 1, 2024 10:52 AM (UTC-8)</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Transit number</span>
              <span className="font-medium">123456789</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Account number</span>
              <span className="font-medium">234-65432-1</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Recipient name</span>
              <span className="font-medium">Demo Store</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Reference code</span>
              <span className="font-medium">F872352</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
            Save as PDF
          </button>
          <button 
            onClick={() => setShowEmailConfirmation(true)}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
          >
            <Mail size={20} />
            Send Email
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
          <p className="text-blue-700">
            Once the funds are received, Paystand reconciles the transfer with the payments and confirms the payment statuses.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            <p className="mb-4">
              We have received your payment on Oct 1, 2024 10:52 AM (UTC-8). If you have any
              questions regarding the payment, please contact Demo Store at{' '}
              <a href="mailto:support@demostore.com" className="text-purple-600 hover:underline">
                support@demostore.com
              </a>
              .
            </p>
            <div className="flex items-center justify-between text-gray-500">
              <div className="flex space-x-4">
                <a href="#" className="hover:text-gray-700">Demo Store</a>
                <a href="#" className="hover:text-gray-700">Help Centre</a>
                <a href="#" className="hover:text-gray-700">Terms</a>
              </div>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-gray-700">Facebook</a>
                <a href="#" className="hover:text-gray-700">Twitter</a>
                <a href="#" className="hover:text-gray-700">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CanadianPaymentConfirmation;