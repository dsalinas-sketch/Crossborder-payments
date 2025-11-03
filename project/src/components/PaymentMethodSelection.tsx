import React, { useState } from 'react';
import { Building2, ChevronDown, ChevronUp } from 'lucide-react';
import PaystandLogin from './PaystandLogin';
import CountrySelection from './CountrySelection';
import USBankTransferFlow from './USBankTransferFlow';
import MexicoPaymentFlow from './MexicoPaymentFlow';
import ACHPaymentForm from './ACHPaymentForm';
import CardPaymentForm from './CardPaymentForm';
import EFTPaymentForm from './EFTPaymentForm';
import SEPAPaymentForm from './SEPAPaymentForm';
import AddFundsFlow from './AddFundsFlow';
import PaymentOption from './PaymentOption';
import { PaymentMethod, BankOption } from '../types';

interface PaymentMethodSelectionProps {
  methods: PaymentMethod[];
  banks: BankOption[];
  selectedCurrency?: string;
  onMethodSelect: (method: string | null) => void;
}

const PaymentMethodSelection: React.FC<PaymentMethodSelectionProps> = ({ methods, banks, selectedCurrency = 'USD', onMethodSelect }) => {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showCountrySelection, setShowCountrySelection] = useState(false);
  const [showUSBankTransfer, setShowUSBankTransfer] = useState(false);
  const [otherMethodsOpen, setOtherMethodsOpen] = useState(false);
  const [showUSFlow, setShowUSFlow] = useState(false);
  const [showACHForm, setShowACHForm] = useState(false);
  const [showPaystandButtons, setShowPaystandButtons] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [showContinueButton, setShowContinueButton] = useState(false);
  const [showEFTForm, setShowEFTForm] = useState(false);
  const [showSEPAForm, setShowSEPAForm] = useState(false);
  const [showMexicoFlow, setShowMexicoFlow] = useState(false);
  
  const paystandNetwork = methods.find(method => method.id === 'paystand-network');
  const domesticBank = methods.find(method => method.id === 'domestic-bank');
  const localPayment = methods.find(method => method.id === 'us-bank');
  const card = methods.find(method => method.id === 'card');
  const otherMethods = methods.filter(method => ['domestic-bank'].includes(method.id));

  const getLocalPaymentMethods = () => {
    switch (selectedCurrency) {
      case 'CAD':
        setShowEFTForm(true);
        break;
      case 'MXN':
        setShowMexicoFlow(true);
        break;
      case 'EUR':
        setShowSEPAForm(true);
        break;
      default:
        break;
    }
  };

  const getLocalPaymentMethod = () => {
    if (selectedCurrency === 'CAD') {
      return {
        ...localPayment,
        name: 'EFT',
        description: 'Pay using Canadian EFT'
      };
    } else if (selectedCurrency === 'MXN') {
      return {
        ...localPayment,
        name: 'SPEI',
        description: 'Pay using Mexican SPEI'
      };
    } else if (selectedCurrency === 'EUR') {
      return {
        ...localPayment,
        name: 'SEPA',
        description: 'Pay using European SEPA'
      };
    }
    return localPayment;
  };

  const modifiedLocalPayment = getLocalPaymentMethod();

  const handleMethodSelect = (methodId: string) => {
    if (methodId === selectedMethod) {
      if (methodId === 'paystand-network') {
        setShowPaystandButtons(!showPaystandButtons);
        setShowLogin(false);
        onMethodSelect(null);
      } else {
        setShowContinueButton(!showContinueButton);
      }
    } else {
      setSelectedMethod(methodId);
      onMethodSelect(methodId);
      if (methodId === 'paystand-network') {
        setShowPaystandButtons(true);
        setShowContinueButton(false);
        setShowLogin(false);
        setShowCountrySelection(false);
        setShowUSBankTransfer(false);
      } else if (methodId === 'domestic-bank') {
        setShowCountrySelection(true);
        setShowContinueButton(false);
        setShowLogin(false);
        setShowUSBankTransfer(false);
        setShowPaystandButtons(false);
      } else {
        setShowContinueButton(true);
        setShowLogin(false);
        setShowCountrySelection(false);
        setShowUSBankTransfer(false);
        setShowPaystandButtons(false);
      }
    }
  };

  const handleContinue = () => {
    if (selectedMethod === 'us-bank' && selectedCurrency === 'USD') {
      setShowACHForm(true);
    } else if (selectedMethod === 'card') {
      setShowCardForm(true);
    } else if (selectedMethod === 'us-bank') {
      switch (selectedCurrency) {
        case 'CAD':
          setShowEFTForm(true);
          break;
        case 'MXN':
          setShowMexicoFlow(true);
          break;
        case 'EUR':
          setShowSEPAForm(true);
          break;
      }
    } else {
      switch (selectedCurrency) {
        case 'CAD':
          setShowEFTForm(true);
          break;
        case 'MXN':
          setShowMexicoFlow(true);
          break;
        case 'EUR':
          setShowSEPAForm(true);
          break;
      }
    }
  };

  const handleBack = () => {
    setShowUSFlow(false);
    setShowUSBankTransfer(false);
    setShowACHForm(false);
    setSelectedMethod(null);
    setShowPaystandButtons(false);
  };

  const handleLoginClick = () => {
    setShowLogin(!showLogin);
  };

  if (showACHForm) {
    return <ACHPaymentForm onBack={handleBack} />;
  }

  if (showUSFlow) {
    return <USBankTransferFlow onBack={handleBack} />;
  }

  if (showEFTForm) {
    return <EFTPaymentForm onBack={() => setShowEFTForm(false)} />;
  }
  
  if (showMexicoFlow) {
    return <MexicoPaymentFlow onBack={() => setShowMexicoFlow(false)} />;
  }

  if (showCardForm) {
    return <CardPaymentForm onBack={() => setShowCardForm(false)} />;
  }
  
  if (showSEPAForm) {
    return <SEPAPaymentForm onBack={() => setShowSEPAForm(false)} />;
  }

  if (showAddFunds) {
    return <AddFundsFlow onClose={() => setShowAddFunds(false)} />;
  }

  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-[#1a365d] mb-6">Select Payment Method</h2>

      {/* Paystand Network */}
      {paystandNetwork && (
        <div>
          <PaymentOption
            key={paystandNetwork.id}
            method={paystandNetwork}
            selected={selectedMethod === paystandNetwork.id}
            onSelect={handleMethodSelect}
            selectedCurrency={selectedCurrency}
          />
          {selectedMethod === 'paystand-network' && showPaystandButtons && (
            <div className="mt-4 flex gap-4">
              <button
                onClick={handleLoginClick}
                className="flex-1 bg-[#1a365d] text-white py-2 px-4 rounded-md hover:bg-[#152a4a] transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => setShowAddFunds(true)}
                className="flex-1 border border-[#1a365d] text-[#1a365d] py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
              >
                Add funds
              </button>
            </div>
          )}
        </div>
      )}

      {/* Paystand Login form */}
      {selectedMethod === 'paystand-network' && showLogin && (
        <PaystandLogin />
      )}

      {/* Local Payment Method */}
      {modifiedLocalPayment && (
        <div className={`transition-opacity duration-200 ${selectedMethod !== modifiedLocalPayment.id ? 'opacity-50 hover:opacity-100' : ''}`}>
          <PaymentOption
            method={modifiedLocalPayment}
            selected={selectedMethod === modifiedLocalPayment.id}
            onSelect={handleMethodSelect}
            selectedCurrency={selectedCurrency}
          />
          {selectedMethod === modifiedLocalPayment.id && showContinueButton && (
            <div className="mt-6">
              <button
                onClick={handleContinue}
                className="w-full bg-[#1a365d] text-white py-2 px-4 rounded-md hover:bg-[#152a4a] transition-colors"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      )}

      {/* Card */}
      {card && (
        <div className={`transition-opacity duration-200 ${selectedMethod !== card.id ? 'opacity-50 hover:opacity-100' : ''}`}>
          <PaymentOption
            method={card}
            selected={selectedMethod === card.id}
            onSelect={handleMethodSelect}
            selectedCurrency={selectedCurrency}
          />
          {selectedMethod === 'card' && showContinueButton && (
            <div className="mt-6">
              <button
                onClick={handleContinue}
                className="w-full bg-[#1a365d] text-white py-2 px-4 rounded-md hover:bg-[#152a4a] transition-colors"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      )}

      {/* Other methods section */}
      <div className="mt-6 border-t pt-4">
        <div 
          className="flex items-center cursor-pointer py-2"
          onClick={() => setOtherMethodsOpen(!otherMethodsOpen)}
        >
          {otherMethodsOpen ? (
            <ChevronUp size={20} className="text-gray-600" />
          ) : (
            <ChevronDown size={20} className="text-gray-600" />
          )}
          <span className="ml-2 font-medium text-[#1a365d]">Other Payment Methods</span>
        </div>

        {otherMethodsOpen && (
          <div className="mt-4">
            {otherMethods.map(method => (
              <div key={method.id} className={`transition-opacity duration-200 ${selectedMethod !== method.id ? 'opacity-50 hover:opacity-100' : ''}`}>
                <PaymentOption
                  method={method}
                  selected={selectedMethod === method.id}
                  onSelect={handleMethodSelect}
                  selectedCurrency={selectedCurrency}
                />
                {method.id === 'domestic-bank' && selectedMethod === 'domestic-bank' && showCountrySelection && (
                  <CountrySelection />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethodSelection;