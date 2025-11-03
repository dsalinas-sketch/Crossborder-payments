import React from 'react';
import { XIcon as Icon } from 'lucide-react';
import { PaymentMethod } from '../types';
import { LucideIcon } from '../utils/LucideIconMap';
import { exchangeRates } from '../utils/exchangeRates';

const currencySymbols = {
  USD: '$',
  CAD: 'CA$',
  MXN: 'MXN$',
  EUR: '€',
  GBP: '£'
};

interface PaymentOptionProps {
  method: PaymentMethod;
  selected: boolean;
  onSelect: (id: string) => void;
  selectedCurrency?: string;
}

const PaymentOption: React.FC<PaymentOptionProps> = ({ method, selected, onSelect, selectedCurrency = 'USD' }) => {
  const LucideIconComponent = LucideIcon[method.icon as keyof typeof LucideIcon];

  const calculateFee = () => {
    if (method.id === 'card') {
      const rate = exchangeRates[selectedCurrency as keyof typeof exchangeRates] || 1;
      const baseAmount = 11200 / rate;
      const fee = baseAmount * 0.04;
      return `${selectedCurrency} ${fee.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`;
    }
    return null;
  };

  return (
    <div 
      className={`flex mb-4 p-6 border-2 rounded-lg transition-all cursor-pointer
        ${selected ? 'border-[#3182ce] bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
      onClick={() => onSelect(method.id)}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-[#1a365d]">
        <LucideIconComponent size={20} />
      </div>
      <div className="ml-4 flex-1 relative">
        <div className="flex items-center">
          <h3 className="text-lg font-medium">{method.name}</h3>
          {method.isVendorPreferred && (
            <div className="ml-4 px-3 py-1 bg-gradient-to-r from-blue-500 to-orange-400 text-white text-xs rounded-full uppercase font-semibold tracking-wider">
              Vendor Preferred
            </div>
          )}
          {method.id === 'card' && (
            <div className="absolute top-0 right-0 text-red-500 text-sm">
              Pay {calculateFee()} in Fee
            </div>
          )}
        </div>
        <p className="text-gray-600 text-sm mt-1">{method.description}</p>
      </div>
    </div>
  );
};

export default PaymentOption;