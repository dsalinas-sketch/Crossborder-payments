import React, { useState, useEffect } from 'react';
import { Building2, ChevronDown, Info } from 'lucide-react';
import MexicoPaymentFlow from './MexicoPaymentFlow';
import CanadaPaymentFlow from './CanadaPaymentFlow';
import USBankTransferFlow from './USBankTransferFlow';
import SEPAInstantPaymentFlow from './SEPAInstantPaymentFlow';
import InteracPaymentFlow from './InteracPaymentFlow';
import ACHPaymentForm from './ACHPaymentForm';
import EFTPaymentForm from './EFTPaymentForm';
import SEPAPaymentForm from './SEPAPaymentForm';
import { Country } from '../types';


interface InternationalTransferFlowProps {
  onBack: () => void;
}

const InternationalTransferFlow: React.FC<InternationalTransferFlowProps> = ({ onBack }) => {
  // Exchange rates against USD - matching BlankPaymentView
  const exchangeRates = {
    USD: 1.0,
    CAD: 0.722581,
    MXN: 0.050909,
    EUR: 1.140051,
    GBP: 1.27
  };

  // Define available currencies matching WalletView
  const availableCountries = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧' }
  ];

  const [selectedSendCountry, setSelectedSendCountry] = useState<Country>(availableCountries[1]); // Default to CAD
  const [selectedReceiveCountry] = useState<Country>({ code: 'USD', name: 'United States', flag: '🇺🇸' });
  const [showSendCountryList, setShowSendCountryList] = useState(false);
  const [showContinueFlow, setShowContinueFlow] = useState(false);
  const [showFXConfirmation, setShowFXConfirmation] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [paymentMethodFee, setPaymentMethodFee] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const getPaymentMethods = () => {
    switch (selectedSendCountry.code) {
      case 'USD':
        return [
          { value: 'ach', label: 'U.S. ACH', fee: 0 },
          { value: 'wire', label: 'Domestic Wire Transfer', fee: 0 }
        ];
      case 'CAD':
        return [
          { value: 'domestic-wire', label: 'Domestic Wire Transfer' },
          { value: 'eft', label: 'EFT', fee: 0.5 },
          { value: 'interac', label: 'Interac' }
        ];
      case 'MXN':
        return [
          { value: 'spei', label: 'SPEI' }
        ];
      case 'EUR':
        return [
          { value: 'sepa', label: 'SEPA', fee: 0.5 },
          { value: 'sepa-instant', label: 'SEPA Instant' }
        ];
      default:
        return [];
    }
  };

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

      // Calculate due date (48 hours from now)
      const due = new Date(now.getTime() + (48 * 60 * 60 * 1000));
      const dueDateOptions: Intl.DateTimeFormatOptions = {
        timeZone: 'America/Los_Angeles',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
        timeZoneName: 'short'
      };
      setDueDate(new Intl.DateTimeFormat('en-US', dueDateOptions).format(due));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getAmount = () => {
    const rate = exchangeRates[selectedSendCountry.code as keyof typeof exchangeRates];
    const amount = 11200 / rate; // Convert from USD to selected currency
    return amount;
  };

  const getExchangeRate = () => {
    const rate = exchangeRates[selectedSendCountry.code as keyof typeof exchangeRates];
    return `1 ${selectedSendCountry.code} = ${rate.toFixed(6)} USD`;
  };

  const calculateFee = (amount: number, method: string) => {
    const methods = getPaymentMethods();
    const selectedMethod = methods.find(m => m.value === method);
    if (selectedMethod?.fee) {
      return amount * (selectedMethod.fee / 100);
    }
    return 0;
  };

  const handlePaymentMethodChange = (method: string) => {
    setSelectedPaymentMethod(method);
    const baseAmount = getAmount();
    const fee = calculateFee(baseAmount, method);
    setPaymentMethodFee(fee);
    setTotalAmount(baseAmount + fee);
  };

  const formatAmount = (amount: number): string => {
    return amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleContinue = () => {
    setShowFXConfirmation(true);
  };

  const handleFXConfirm = () => {
    setShowFXConfirmation(false);
    setShowContinueFlow(true);
  };

  if (showContinueFlow) {
    if (selectedSendCountry.code === 'CAD') {
      if (selectedPaymentMethod === 'eft') {
        return <EFTPaymentForm onBack={() => setShowContinueFlow(false)} />;
      } else if (selectedPaymentMethod === 'interac') {
        return <InteracPaymentFlow onBack={() => setShowContinueFlow(false)} />;
      } else {
        return <CanadaPaymentFlow onBack={() => setShowContinueFlow(false)} />;
      }
    }
    if (selectedSendCountry.code === 'EUR') {
      if (selectedPaymentMethod === 'sepa') {
        return <SEPAPaymentForm onBack={() => setShowContinueFlow(false)} />;
      } else if (selectedPaymentMethod === 'sepa-instant') {
        return <SEPAInstantPaymentFlow onBack={() => setShowContinueFlow(false)} />;
      }
    }
    if (selectedSendCountry.code === 'MXN') {
      return <MexicoPaymentFlow onBack={() => setShowContinueFlow(false)} />;
    }
    if (selectedSendCountry.code === 'USD') {
      if (selectedPaymentMethod === 'ach') {
        return <ACHPaymentForm onBack={() => setShowContinueFlow(false)} />;
      }
      if (selectedPaymentMethod === 'wire') {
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
                <button onClick={() => setShowContinueFlow(false)} className="hover:text-blue-600 transition-colors">
                  PAYMENT METHOD
                </button>
                <span>›</span>
                <span className="text-blue-600">PAY</span>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Bank Transfer Details</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-600 mb-2">Amount</label>
                    <div className="p-4 border rounded-lg">
                      <span className="text-2xl font-semibold">${formatAmount(getAmount())} USD</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-600 mb-2">Bank Details</label>
                    <div className="space-y-4 p-4 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Bank Name</span>
                        <span className="font-medium">CITIBANK NA</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Account Number</span>
                        <span className="font-medium">234654321</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Routing Number</span>
                        <span className="font-medium">123456789</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Reference Code</span>
                        <div className="relative inline-block">
                          <span className="font-medium">F872352</span>
                          <div className="absolute -inset-1 border-2 border-red-500 rounded-full pointer-events-none"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => setShowContinueFlow(false)}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Done
                  </button>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-700 text-sm">
                    Please ensure to include the reference code when making your transfer. This helps us match your payment correctly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      }
    }
  }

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
          <h2 className="text-xl font-semibold text-[#1a365d] mb-6">Local Currency Payment</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">You send</label>
              <div className="flex items-center justify-between border rounded-lg p-6">
                <span className="text-3xl font-semibold">{formatAmount(getAmount())} {selectedSendCountry.code}</span>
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
                  {availableCountries.map((country) => (
                    <button
                      key={country.code}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between"
                      onClick={() => {
                        setSelectedSendCountry(country);
                        setShowSendCountryList(false);
                      }}
                    >
                      <span className="text-lg">{country.name}</span>
                      <span className="text-2xl">{country.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center text-sm text-gray-600">
              <div className="flex items-center">
                <span>{getExchangeRate()}</span>
                <Info size={16} className="ml-1" />
              </div>
              <span className="mx-2">•</span>
              <span>Today at {currentTime}</span>
              <span className="mx-2">•</span>
              <span>Due by {dueDate}</span>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Recipient gets</label>
              <div className="flex items-center justify-between border rounded-lg p-6">
                <span className="text-3xl font-semibold">$11,200.00 USD</span>
                <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded">
                  <span className="text-lg">{selectedReceiveCountry.name}</span>
                  <span className="text-2xl ml-2">{selectedReceiveCountry.flag}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t pt-6">
              <div>
                <label className="block text-sm text-gray-600 mb-3">Paying with</label>
                {getPaymentMethods().length > 0 ? (
                  <select
                    value={selectedPaymentMethod}
                    onChange={(e) => handlePaymentMethodChange(e.target.value)}
                    className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
                  >
                    <option value="">Select payment method</option>
                    {getPaymentMethods().map(method => (
                      <option key={method.value} value={method.value}>
                        {method.label} {method.fee ? `(${method.fee}%)` : '(0.0%)'}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-gray-500 mb-4">No payment methods available for this currency</p>
                )}
              </div>

              <div className="flex justify-between items-center text-gray-700">
                <span>Payment Method Fee</span>
                <span className="text-lg font-medium">{formatAmount(paymentMethodFee)} {selectedSendCountry.code}</span>
              </div>
              <div className="flex justify-between items-center border-t pt-4">
                <span className="text-lg font-semibold">Total Amount</span>
                <span className="text-3xl font-bold text-[#1a365d]">{formatAmount(totalAmount)} {selectedSendCountry.code}</span>
              </div>
            </div>
          </div>

          <button 
            onClick={handleContinue}
            className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors mt-6"
          >
            Continue
          </button>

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
      </div>
    </div>
  );
};

export default InternationalTransferFlow;