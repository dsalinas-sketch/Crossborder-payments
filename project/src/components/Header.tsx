import React from 'react';
import { Building2, Globe, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onCurrencyChange?: (currency: string) => void;
}

const currencies = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' }
];

const Header: React.FC<HeaderProps> = ({ onCurrencyChange }) => {
  const [showCurrencyDropdown, setShowCurrencyDropdown] = React.useState(false);
  const [selectedCurrency, setSelectedCurrency] = React.useState(currencies[0]);

  return (
    <header className="border-b border-gray-200 py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Building2 size={28} className="text-[#1a365d]" />
          <span className="text-2xl font-bold text-[#1a365d]">paystand</span>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Globe size={20} className="text-gray-600" />
            <span className="text-gray-700">Invoice Currency</span>
            <span className="text-xl">{selectedCurrency.flag}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>
          
          {showCurrencyDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
              {currencies.map((currency) => (
                <button
                  key={currency.code}
                  className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                  onClick={() => {
                    setSelectedCurrency(currency);
                    setShowCurrencyDropdown(false);
                    onCurrencyChange?.(currency.code);
                  }}
                >
                  <span className="text-gray-700">{currency.code}</span>
                  <span className="text-xl">{currency.flag}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;