import React, { useState, useEffect } from 'react';
import { ChevronDown, Info, Building2, FileText, Mail } from 'lucide-react';
import { Country } from '../../types';
import MexicoPaymentFlow from '../MexicoPaymentFlow';
import CanadaPaymentFlow from '../CanadaPaymentFlow';
import USBankTransferFlow from '../USBankTransferFlow';

const BlankPaymentView: React.FC = () => {
  // Exchange rates against USD
  const exchangeRates = {
    USD: 1.0,
    CAD: 0.722581,
    MXN: 0.050909,
    EUR: 1.140051,
    GBP: 1.27
  };

  // Define available currencies matching WalletView
  const availableCurrencies = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸', balance: '20,000.00' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', balance: '20,000.00' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺', balance: '10,000.00' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧', balance: '0.00' },
    { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', balance: '250,000.00' }
  ];

  // Set default selected currency to CAD since the invoice is in CAD
  const [selectedSendCountry, setSelectedSendCountry] = useState<Country>({
    code: 'CAD',
    name: 'Canadian Dollar',
    flag: '🇨🇦'
  });
  
  const [selectedReceiveCountry] = useState<Country>({ 
    code: 'USD', 
    name: 'United States of America', 
    flag: '🇺🇸' 
  });
  const [showSendCountryList, setShowSendCountryList] = useState(false);
  const [showReceiveCountryList, setShowReceiveCountryList] = useState(false);
  const [showContinueFlow, setShowContinueFlow] = useState(false);
  const [showReviewScreen, setShowReviewScreen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const getAmount = () => {
    const rate = exchangeRates[selectedSendCountry.code as keyof typeof exchangeRates];
    const amount = 11200 / rate; // Convert from USD to selected currency
    return `${amount.toLocaleString('en-US', { 
      minimumFractionDigits: 2,
      maximumFractionDigits: 2 
    })} ${selectedSendCountry.code}`;
  };

  const getExchangeRate = () => {
    const rate = exchangeRates[selectedSendCountry.code as keyof typeof exchangeRates];
    return `1 ${selectedSendCountry.code} = ${rate.toFixed(6)} USD`;
  };

  const getAvailableFunds = () => {
    const currency = availableCurrencies.find(c => c.code === selectedSendCountry.code);
    return currency ? `${currency.balance} ${currency.code}` : '0.00';
  };

  const handleContinue = () => {
    setShowReviewScreen(true);
  };

  const handleSubmit = () => {
    setShowConfirmation(true);
  };

  if (showContinueFlow) {
    if (selectedSendCountry.code === 'CAD') {
      return <CanadaPaymentFlow onBack={() => setShowContinueFlow(false)} />;
    }
    if (selectedSendCountry.code === 'MXN') {
      return <MexicoPaymentFlow onBack={() => setShowContinueFlow(false)} />;
    }
    if (selectedSendCountry.code === 'USD') {
      return <USBankTransferFlow onBack={() => setShowContinueFlow(false)} />;
    }
  }

  if (showConfirmation) {
    return (
      <div className="p-6">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-bold mb-2">Payment Confirmation</h2>
          <p className="text-blue-600 font-medium mb-6">Thank you for your payment!</p>
          
          <div className="bg-white rounded-lg p-6 mb-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Payment Sent</label>
                <div className="flex items-center justify-between border rounded-lg p-4">
                  <span className="text-2xl font-semibold">{getAmount()}</span>
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded">
                    <span className="text-lg">{selectedSendCountry.name}</span>
                    <span className="text-2xl">{selectedSendCountry.flag}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center">
                  <span>{getExchangeRate()}</span>
                  <Info size={16} className="ml-1" />
                </div>
                <span className="mx-2">•</span>
                <span>Today at 10:52 AM (UTC-8)</span>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Amount Received</label>
                <div className="flex items-center justify-between border rounded-lg p-4">
                  <span className="text-2xl font-semibold">$11,200.00 USD</span>
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded">
                    <span className="text-lg">{selectedReceiveCountry.name}</span>
                    <span className="text-2xl">{selectedReceiveCountry.flag}</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600">Recipient Name</p>
                  <p className="font-medium">Demo Store</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <FileText size={20} />
              Save as PDF
            </button>
            <button 
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Mail size={20} />
              Send Email
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showReviewScreen) {
    return (
      <div className="p-6">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-bold mb-6">Review Payment Information</h2>
          
          <div className="bg-white rounded-lg p-6 mb-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-gray-600 mb-2">You send</label>
                <div className="flex items-center justify-between border rounded-lg p-4">
                  <span className="text-2xl font-semibold">{getAmount()}</span>
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded">
                    <span className="text-lg">{selectedSendCountry.name}</span>
                    <span className="text-2xl">{selectedSendCountry.flag}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center">
                  <span>{getExchangeRate()}</span>
                  <Info size={16} className="ml-1" />
                </div>
                <span className="mx-2">•</span>
                <span>Today at 10:52 AM (UTC-8)</span>
                <span className="mx-2">•</span>
                <div className="flex items-center">
                  <span className="font-semibold">Available funds: {getAvailableFunds()}</span>
                  <Info size={16} className="ml-1" />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Recipient gets</label>
                <div className="flex items-center justify-between border rounded-lg p-4">
                  <span className="text-2xl font-semibold">$11,200.00 USD</span>
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded">
                    <span className="text-lg">{selectedReceiveCountry.name}</span>
                    <span className="text-2xl">{selectedReceiveCountry.flag}</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600">Recipient Name</p>
                  <p className="font-medium">Demo Store</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => setShowReviewScreen(false)}
              className="flex-1 py-4 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Back
            </button>
            <button 
              onClick={handleSubmit}
              className="flex-1 bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Payment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-lg mx-auto">
        <div className="space-y-6">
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
                  <div className="absolute z-50 w-[calc(100%-3rem)] bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {availableCurrencies.map((currency) => (
                      <button
                        key={currency.code}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center justify-between"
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

            <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
              <div className="flex items-center">
                <span>{getExchangeRate()}</span>
                <Info size={16} className="ml-1" />
              </div>
              <span className="mx-2">•</span>
              <span>Today at 10:52 AM (UTC-8)</span>
              <span className="mx-2">•</span>
              <div className="flex items-center">
                <span className="font-semibold">Available funds: {getAvailableFunds()}</span>
                <Info size={16} className="ml-1" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-2">Recipient gets</label>
              <div className="flex items-center justify-between border rounded-lg p-4">
                <span className="text-2xl font-semibold">$11,200.00 USD</span>
                <button 
                  className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded"
                  onClick={() => setShowReceiveCountryList(!showReceiveCountryList)}
                >
                  <span className="text-lg">{selectedReceiveCountry.name}</span>
                  <span className="text-2xl ml-2">{selectedReceiveCountry.flag}</span>
                  <ChevronDown size={20} />
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={handleContinue}
            className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlankPaymentView;