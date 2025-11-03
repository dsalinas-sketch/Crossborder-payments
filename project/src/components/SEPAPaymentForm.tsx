import React, { useState } from 'react';
import { Building2, ArrowLeft } from 'lucide-react';

interface SEPAPaymentFormProps {
  onBack: () => void;
}

const SEPAPaymentForm: React.FC<SEPAPaymentFormProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    iban: '',
    email: '',
    fullName: '',
    country: 'Germany',
    addressLine1: '',
    addressLine2: '',
    postalCode: '',
    city: ''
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
          <h2 className="text-xl font-semibold text-gray-900 mb-6">SEPA Payment Details</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-600 mb-2">IBAN</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.iban}
                  onChange={(e) => setFormData({ ...formData, iban: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="DE00 0000 0000 0000 0000 00"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Full name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Country or region</label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Spain">Spain</option>
                <option value="Italy">Italy</option>
                <option value="Netherlands">Netherlands</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Address line 1</label>
              <input
                type="text"
                value={formData.addressLine1}
                onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Street address"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Address line 2</label>
              <input
                type="text"
                value={formData.addressLine2}
                onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Apt., suite, unit number, etc. (optional)"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">Postal code</label>
              <input
                type="text"
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter postal code"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-2">City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter city"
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

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-700 text-sm">
              Your payment will be processed securely through our SEPA network. Funds will be debited from your account within 1-2 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEPAPaymentForm;