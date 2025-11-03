import React, { useState, useEffect } from 'react';
import { ChevronDown, Info, Building2, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface NewInternationalTransferProps {
  onClose: () => void;
}

interface Currency {
  code: string;
  name: string;
  flag: string;
}

interface BankDetails {
  accountNumber: string;
  routingNumber: string;
  recipientName: string;
  bankName: string;
}

const NewInternationalTransfer: React.FC<NewInternationalTransferProps> = ({ onClose }) => {
  const [currentTime, setCurrentTime] = useState('');
  const [recipientAmount, setRecipientAmount] = useState('0.00');
  const [showSendCurrencyList, setShowSendCurrencyList] = useState(false);
  const [showReceiveCurrencyList, setShowReceiveCurrencyList] = useState(false);
  const [showBankForm, setShowBankForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showFXConfirmation, setShowFXConfirmation] = useState(false);
  
  const [bankDetails, setBankDetails] = useState<BankDetails>({
    accountNumber: '',
    routingNumber: '',
    recipientName: '',
    bankName: ''
  });
  
  const currencies: Currency[] = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧' }
  ];

  const [selectedSendCurrency, setSelectedSendCurrency] = useState(currencies[0]);
  const [selectedReceiveCurrency, setSelectedReceiveCurrency] = useState(currencies[1]);

  const exchangeRateMatrix = {
    USD: {
      CAD: 1.384,
      MXN: 19.64,
      EUR: 0.877,
      GBP: 0.787,
      USD: 1.0
    },
    CAD: {
      USD: 0.722581,
      MXN: 14.19,
      EUR: 0.634,
      GBP: 0.569,
      CAD: 1.0
    },
    MXN: {
      USD: 0.050909,
      CAD: 0.0704,
      EUR: 0.0447,
      GBP: 0.0401,
      MXN: 1.0
    },
    EUR: {
      USD: 1.140051,
      CAD: 1.578,
      MXN: 22.39,
      GBP: 0.897,
      EUR: 1.0
    },
    GBP: {
      USD: 1.27,
      CAD: 1.758,
      MXN: 24.96,
      EUR: 1.115,
      GBP: 1.0
    }
  };

  const calculateSendAmount = () => {
    const amount = parseFloat(recipientAmount);
    if (isNaN(amount)) return '0.00';
    
    const rate = exchangeRateMatrix[selectedReceiveCurrency.code][selectedSendCurrency.code];
    const sendAmount = amount * rate;
    
    return sendAmount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleRecipientAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^0-9.]/g, '');
    
    const decimalCount = (value.match(/\./g) || []).length;
    if (decimalCount > 1) {
      value = value.replace(/\./g, (match, index, original) => 
        index === original.indexOf('.') ? match : ''
      );
    }

    if (value.includes('.')) {
      const [whole, decimal] = value.split('.');
      value = `${whole}.${decimal.slice(0, 2)}`;
    }

    const number = parseFloat(value);
    if (!isNaN(number)) {
      setRecipientAmount(number.toFixed(2));
    } else if (value === '' || value === '.') {
      setRecipientAmount('0.00');
    }
  };

  const getExchangeRate = () => {
    const rate = exchangeRateMatrix[selectedSendCurrency.code][selectedReceiveCurrency.code];
    return `1 ${selectedSendCurrency.code} = ${rate.toFixed(6)} ${selectedReceiveCurrency.code}`;
  };

  const getAvailableFunds = () => {
    const fundsMap = {
      USD: '20,000.00',
      CAD: '20,000.00',
      MXN: '250,000.00',
      EUR: '10,000.00',
      GBP: '0.00'
    };
    return `${fundsMap[selectedSendCurrency.code as keyof typeof fundsMap]} ${selectedSendCurrency.code}`;
  };

  const handleBankDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  const handleConfirmPayment = () => {
    setShowSuccess(true);
  };

  const handleContinue = () => {
    setShowFXConfirmation(true);
  };

  const handleFXConfirm = () => {
    setShowFXConfirmation(false);
    setShowBankForm(true);
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
        timeZone: 'America/Los_Angeles'
      };
      setCurrentTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Building2 size={28} className="text-[#1a365d]" />
              <span className="text-2xl font-bold text-[#1a365d] ml-2">paystand</span>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Payment Confirmed!</h2>
            <p className="text-gray-600 mt-2">Your international transfer has been initiated</p>
          </div>

          <div className="bg-white rounded-lg border p-6 mb-6">
            <h3 className="text-lg font-medium mb-4">Transfer Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Amount Sent</span>
                <span className="font-medium">{calculateSendAmount()} {selectedSendCurrency.code}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Recipient Gets</span>
                <span className="font-medium">{recipientAmount} {selectedReceiveCurrency.code}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Recipient Name</span>
                <span className="font-medium">{bankDetails.recipientName}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Bank Name</span>
                <span className="font-medium">{bankDetails.bankName}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Reference Number</span>
                <span className="font-medium">TRX-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <p className="text-blue-700 text-sm">
              You will receive an email confirmation with these details. The recipient should receive
              the funds within 1-2 business days.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  if (showConfirmation) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6">
          <div className="flex items-center mb-6">
            <button 
              onClick={() => setShowConfirmation(false)}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={24} />
            </button>
            <h2 className="text-xl font-semibold ml-4">Confirm Transfer</h2>
          </div>

          <div className="bg-white rounded-lg border p-6 mb-6">
            <h3 className="text-lg font-medium mb-4">Review Transfer Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">You Send</span>
                <span className="font-medium">{calculateSendAmount()} {selectedSendCurrency.code}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Recipient Gets</span>
                <span className="font-medium">{recipientAmount} {selectedReceiveCurrency.code}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Exchange Rate</span>
                <span className="font-medium">{getExchangeRate()}</span>
              </div>
              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Recipient Details</h4>
                <div className="space-y-2">
                  <p><span className="text-gray-600">Name:</span> {bankDetails.recipientName}</p>
                  <p><span className="text-gray-600">Bank:</span> {bankDetails.bankName}</p>
                  <p><span className="text-gray-600">Account Number:</span> ****{bankDetails.accountNumber.slice(-4)}</p>
                  <p><span className="text-gray-600">Routing Number:</span> ****{bankDetails.routingNumber.slice(-4)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowConfirmation(false)}
              className="flex-1 px-6 py-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Back
            </button>
            <button
              onClick={handleConfirmPayment}
              className="flex-1 bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Confirm Payment
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showBankForm) {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6">
          <div className="flex items-center mb-6">
            <button 
              onClick={() => setShowBankForm(false)}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={24} />
            </button>
            <h2 className="text-xl font-semibold ml-4">Recipient Bank Details</h2>
          </div>

          <form onSubmit={handleBankDetailsSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Name
              </label>
              <input
                type="text"
                required
                value={bankDetails.recipientName}
                onChange={(e) => setBankDetails({ ...bankDetails, recipientName: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter recipient's full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank Name
              </label>
              <input
                type="text"
                required
                value={bankDetails.bankName}
                onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter bank name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Number
              </label>
              <input
                type="text"
                required
                value={bankDetails.accountNumber}
                onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter account number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Routing/Transit Number
              </label>
              <input
                type="text"
                required
                value={bankDetails.routingNumber}
                onChange={(e) => setBankDetails({ ...bankDetails, routingNumber: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter routing number"
              />
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-blue-700 text-sm">
                Please ensure all bank details are correct. Incorrect details may result in failed transfers
                or delays.
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue to Review
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto">
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-gray-600 mb-2">You send</label>
            <div className="flex items-center justify-between border rounded-lg p-4 bg-white">
              <span className="text-2xl font-semibold">{calculateSendAmount()} {selectedSendCurrency.code}</span>
              <div className="relative">
                <button 
                  className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded"
                  onClick={() => setShowSendCurrencyList(!showSendCurrencyList)}
                >
                  <span>{selectedSendCurrency.name}</span>
                  <span className="text-2xl">{selectedSendCurrency.flag}</span>
                  <ChevronDown size={20} />
                </button>
                {showSendCurrencyList && (
                  <div className="absolute z-10 mt-2 w-full bg-white border rounded-lg shadow-lg">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between"
                        onClick={() => {
                          setSelectedSendCurrency(currency);
                          setShowSendCurrencyList(false);
                        }}
                      >
                        <span>{currency.name}</span>
                        <span className="text-2xl">{currency.flag}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center">
              <span>{getExchangeRate()}</span>
              <Info size={16} className="ml-1" />
            </div>
            <span className="mx-2">•</span>
            <span>Today at {currentTime} (UTC-8)</span>
            <span className="mx-2">•</span>
            <div className="flex items-center">
              <span>Available funds: {getAvailableFunds()}</span>
              <Info size={16} className="ml-1" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-2">Recipient gets</label>
            <div className="flex items-center justify-between border rounded-lg p-4 bg-white">
              <div className="flex items-center">
                <input
                  type="text"
                  value={recipientAmount}
                  onChange={handleRecipientAmountChange}
                  className="text-2xl font-semibold w-48 focus:outline-none"
                  placeholder="0.00"
                />
                <span className="text-2xl font-semibold ml-2">{selectedReceiveCurrency.code}</span>
              </div>
              <div className="relative">
                <button 
                  className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded"
                  onClick={() => setShowReceiveCurrencyList(!showReceiveCurrencyList)}
                >
                  <span>{selectedReceiveCurrency.name}</span>
                  <span className="text-2xl">{selectedReceiveCurrency.flag}</span>
                  <ChevronDown size={20} />
                </button>
                {showReceiveCurrencyList && (
                  <div className="absolute z-10 mt-2 w-full bg-white border rounded-lg shadow-lg">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between"
                        onClick={() => {
                          setSelectedReceiveCurrency(currency);
                          setShowReceiveCurrencyList(false);
                        }}
                      >
                        <span>{currency.name}</span>
                        <span className="text-2xl">{currency.flag}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <button 
            onClick={handleContinue}
            className={`w-full bg-blue-600 text-white py-4 rounded-lg transition-colors ${
              parseFloat(recipientAmount) > 0 ? 'hover:bg-blue-700' : 'opacity-50 cursor-not-allowed'
            }`}
            disabled={parseFloat(recipientAmount) === 0}
          >
            Continue
          </button>
        </div>
      </div>

      {/* FX Rate Confirmation Modal */}
      {showFXConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-lg w-full mx-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Foreign Exchange Rate Terms
            </h2>
            
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-8">
              <p className="text-gray-700">
                The exchange rate is guaranteed for today only. To ensure your payment is processed under this rate, please initiate the transfer promptly. Payments initiated after today may be subject to a new exchange rate and additional fees.
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowFXConfirmation(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                Go Back
              </button>
              <button
                onClick={handleFXConfirm}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewInternationalTransfer;