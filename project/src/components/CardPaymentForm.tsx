import React, { useState } from 'react';
import { Building2, ArrowLeft, User, CreditCard, Calendar, Lock } from 'lucide-react';

interface CardPaymentFormProps {
  onBack: () => void;
}

const CardPaymentForm: React.FC<CardPaymentFormProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    nameOnCard: '',
    cardNumber: '',
    expiryDate: '',
    csc: ''
  });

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
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Card Payment Details</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-600 mb-2">Name on Card</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  value={formData.nameOnCard}
                  onChange={(e) => setFormData({ ...formData, nameOnCard: e.target.value })}
                  className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Name on Card"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Card Number</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  value={formData.cardNumber}
                  onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Card Number"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-2">MM / YY</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="MM / YY"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 mb-2">CSC</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={formData.csc}
                    onChange={(e) => setFormData({ ...formData, csc: e.target.value })}
                    className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="CSC"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={onBack}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Back
            </button>
            <button
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Enter Billing Information
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-700 text-sm">
              Your payment will be processed securely. Card details are encrypted and never stored on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPaymentForm;