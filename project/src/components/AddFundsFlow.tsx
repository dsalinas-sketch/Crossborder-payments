import React, { useState, useEffect } from 'react';
import { Building2, ChevronDown, Info, ArrowLeft, ChevronRight } from 'lucide-react';
import { Country } from '../types';
import MexicoPaymentFlow from './MexicoPaymentFlow';
import CanadaPaymentFlow from './CanadaPaymentFlow';
import USBankTransferFlow from './USBankTransferFlow';
import MexicanBankTransferSimulation from './MexicanBankTransferSimulation';

interface AddFundsFlowProps {
  onClose: () => void;
}

const AddFundsFlow: React.FC<AddFundsFlowProps> = ({ onClose }) => {
  const exchangeRates = {
    USD: 1.0,
    CAD: 0.722581,
    MXN: 0.050909,
    EUR: 1.140051,
    GBP: 1.27
  };

  const availableCurrencies = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸', balance: '20,000.00' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', balance: '20,000.00' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺', balance: '10,000.00' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧', balance: '0.00' },
    { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', balance: '250,000.00' }
  ];

  const [selectedSendCountry, setSelectedSendCountry] = useState<Country>({
    code: 'CAD',
    name: 'Canadian Dollar',
    flag: '🇨🇦'
  });
  const [selectedReceiveCountry] = useState<Country>({ code: 'USD', name: 'United States', flag: '🇺🇸' });
  const [showSendCountryList, setShowSendCountryList] = useState(false);
  const [showContinueFlow, setShowContinueFlow] = useState(false);
  const [showMexicanSimulation, setShowMexicanSimulation] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
        timeZone: 'America/Los_Angeles'
      };
      setCurrentTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getAmount = () => {
    const rate = exchangeRates[selectedSendCountry.code as keyof typeof exchangeRates];
    const amount = 11200 / rate;
    return `${amount.toLocaleString('en-US', { 
      minimumFractionDigits: 2,
      maximumFractionDigits: 2 
    })} ${selectedSendCountry.code}`;
  };

  const getExchangeRate = () => {
    const rate = exchangeRates[selectedSendCountry.code as keyof typeof exchangeRates];
    return `1 ${selectedSendCountry.code} = ${rate.toFixed(6)} USD`;
  };

  const handleContinue = () => {
    setShowContinueFlow(true);
  };

  if (showMexicanSimulation) {
    return <MexicanBankTransferSimulation onBack={() => setShowMexicanSimulation(false)} isAddFunds={true} />;
  }

  if (showContinueFlow) {
    if (selectedSendCountry.code === 'CAD') {
      return <CanadaPaymentFlow onBack={() => setShowContinueFlow(false)} isAddFunds={true} />;
    }
    if (selectedSendCountry.code === 'MXN') {
      return (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
          <div className="p-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Building2 size={28} className="text-[#1a365d]" />
                <span className="text-2xl font-bold text-[#1a365d] ml-2">paystand</span>
              </div>
              <button 
                onClick={() => setShowMexicanSimulation(true)}
                className="flex items-center text-blue-600 hover:text-blue-700"
              >
                <span className="mr-2">Simular transferencia bancaria</span>
                <ChevronRight size={20} />
              </button>
            </div>
            <MexicoPaymentFlow onBack={() => setShowContinueFlow(false)} isAddFunds={true} />
          </div>
        </div>
      );
    }
    if (selectedSendCountry.code === 'USD') {
      return <USBankTransferFlow onBack={() => setShowContinueFlow(false)} isAddFunds={true} />;
    }
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onClose}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex items-center">
              <Building2 size={28} className="text-[#1a365d]" />
              <span className="text-2xl font-bold text-[#1a365d] ml-2">paystand</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg">
          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">You send</label>
            <div className="space-y-4">
              <div className="flex items-center justify-between border rounded-lg p-4">
                <span className="text-2xl font-semibold">{getAmount()}</span>
                <button 
                  className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded"
                  onClick={() => setShowSendCountryList(!showSendCountryList)}
                >
                  <span className="text-lg">{selectedSendCountry.name}</span>
                  <span className="text-2xl ml-2">{selectedSendCountry.flag}</span>
                  <ChevronDown size={20} />
                </button>
              </div>
              {showSendCountryList && (
                <div className="absolute z-50 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto w-[calc(100%-3rem)]">
                  {availableCurrencies.map((currency) => (
                    <button
                      key={currency.code}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between"
                      onClick={() => {
                        setSelectedSendCountry({
                          code: currency.code,
                          name: currency.name,
                          flag: currency.flag
                        });
                        setShowSendCountryList(false);
                      }}
                    >
                      <div>
                        <span className="text-lg">{currency.name}</span>
                        <div className="text-sm text-gray-500">Available: {currency.balance} {currency.code}</div>
                      </div>
                      <span className="text-2xl">{currency.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center text-sm text-gray-600 mb-6">
            <div className="flex items-center">
              <span>{getExchangeRate()}</span>
              <Info size={16} className="ml-1" />
            </div>
            <span className="mx-2">•</span>
            <span>Today at {currentTime}</span>
          </div>

          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">Recipient gets</label>
            <div className="flex items-center justify-between border rounded-lg p-4">
              <span className="text-2xl font-semibold">$11,200.00 USD</span>
              <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded">
                <span className="text-lg">{selectedReceiveCountry.name}</span>
                <span className="text-2xl ml-2">{selectedReceiveCountry.flag}</span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={handleContinue}
          className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors mt-6"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default AddFundsFlow;