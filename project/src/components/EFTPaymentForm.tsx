import React, { useState } from 'react';
import { Building2, ArrowLeft } from 'lucide-react';

interface EFTPaymentFormProps {
  onBack: () => void;
}

const EFTPaymentForm: React.FC<EFTPaymentFormProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    nameOnAccount: '',
    accountHolderType: '',
    accountType: '',
    institutionNumber: '',
    transitNumber: '',
    bankName: '',
    accountNumber: '',
    confirmAccount: ''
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
          <h2 className="text-xl font-semibold text-gray-900 mb-6">EFT Payment Details</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-600 mb-2">Name on Account</label>
              <input
                type="text"
                value={formData.nameOnAccount}
                onChange={(e) => setFormData({ ...formData, nameOnAccount: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter name on account"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Account Holder Type</label>
              <select
                value={formData.accountHolderType}
                onChange={(e) => setFormData({ ...formData, accountHolderType: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select type</option>
                <option value="personal">Personal</option>
                <option value="business">Business</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Account Type</label>
              <select
                value={formData.accountType}
                onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select type</option>
                <option value="checking">Checking</option>
                <option value="savings">Savings</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Institution Number (eg. 246)</label>
              <input
                type="text"
                value={formData.institutionNumber}
                onChange={(e) => setFormData({ ...formData, institutionNumber: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter institution number"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Transit Number (eg. 14552)</label>
              <input
                type="text"
                value={formData.transitNumber}
                onChange={(e) => setFormData({ ...formData, transitNumber: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter transit number"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Bank Name</label>
              <input
                type="text"
                value={formData.bankName}
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter bank name"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Account Number</label>
              <input
                type="text"
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter account number"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Confirm Account</label>
              <input
                type="text"
                value={formData.confirmAccount}
                onChange={(e) => setFormData({ ...formData, confirmAccount: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Confirm account number"
              />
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
        </div>
      </div>
    </div>
  );
};

export default EFTPaymentForm;