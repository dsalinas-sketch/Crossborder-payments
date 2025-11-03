import React from 'react';
import { FileClock } from 'lucide-react';
import { PaymentSummary as PaymentSummaryType } from '../types';
import clsx from 'clsx';

const exchangeRates = {
  USD: 1.0,
  CAD: 0.722581,
  MXN: 0.050909,
  EUR: 1.140051
};

interface PaymentSummaryProps {
  summary: PaymentSummaryType;
  selectedCurrency?: string;
  selectedMethod?: string | null;
}

const currencies = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' }
];

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'symbol',
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(amount);
};

const convertAmount = (amount: number, fromCurrency: string): number => {
  const rate = exchangeRates[fromCurrency as keyof typeof exchangeRates];
  return amount / rate;
};

const formatAmountWithCurrency = (amount: number, currency: string): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    currencyDisplay: 'symbol',
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(amount);
};

const PaymentSummary: React.FC<PaymentSummaryProps> = ({ summary, selectedCurrency = 'USD', selectedMethod = null }) => {
  const currency = currencies.find(c => c.code === selectedCurrency) || currencies[0];
  
  const convertedAmountDue = convertAmount(summary.amountDue, currency.code);
  const convertedSubtotal = convertAmount(summary.subtotal, currency.code);
  
  // Calculate card fee (4% of subtotal)
  const cardFee = convertedSubtotal * 0.04;
  
  // Calculate Paystand Network discount (1% of subtotal)
  const paystandDiscount = selectedMethod === 'paystand-network' ? convertedSubtotal * 0.01 : 0;
  
  // Calculate savings
  const savings = selectedMethod === 'paystand-network' 
    ? cardFee + paystandDiscount // Card fee savings + 1% discount
    : selectedMethod && selectedMethod !== 'card' 
      ? cardFee // Just card fee savings for other payment methods
      : 0;
  
  const convertedTotalPayable = convertedSubtotal + (selectedMethod === 'card' ? cardFee : 0) - paystandDiscount;
  
  return (
    <div className="bg-white rounded-lg p-6">
      {selectedMethod && selectedMethod !== 'card' && (
        <div className={clsx(
          "mb-6 p-4 rounded-lg bg-green-50",
          "flex flex-col"
        )}>
          <div className="text-[#1a365d] font-semibold text-lg">
            YOU ARE EFFECTIVELY SAVING {formatAmountWithCurrency(savings, currency.code)}
          </div>
          <div className="text-gray-600">
            by using {(() => {
              if (selectedMethod === 'paystand-network') return 'Paystand Network';
              if (selectedMethod === 'us-bank') {
                switch (currency.code) {
                  case 'USD': return 'U.S. ACH';
                  case 'EUR': return 'SEPA';
                  case 'MXN': return 'SPEI';
                  case 'CAD': return 'EFT';
                  default: return 'Local Currency Payment';
                }
              }
              return '';
            })()}
          </div>
        </div>
      )}
      {selectedMethod === 'card' && (
        <div className={clsx(
          "mb-6 p-4 rounded-lg bg-red-50",
          "flex flex-col"
        )}>
          <div className="text-[#1a365d] font-semibold text-lg">
            YOU ARE PAYING {formatAmountWithCurrency(cardFee, currency.code)} EXTRA
          </div>
          <div className="text-gray-600">
            by using Card method
          </div>
        </div>
      )}
      
      <h2 className="text-xl font-semibold text-[#1a365d] mb-6">Payment Summary</h2>
      
      <div className="flex items-start mb-6">
        <FileClock size={22} className="text-gray-500 mt-1" />
        <div className="ml-4">
          <div className="font-medium text-gray-800">
            {summary.invoices.join(', ')}
          </div>
          <div className="text-sm text-gray-600">
            Total {summary.totalInvoices} Invoices
          </div>
        </div>
      </div>
      
      <div className="border-t border-b py-4 mb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-700">Amount Due</span>
          <span className="font-medium text-gray-800">
            {formatAmountWithCurrency(convertedAmountDue, currency.code)}
          </span>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Subtotal</span>
            <span className="font-medium text-gray-800">
              {formatAmountWithCurrency(convertedSubtotal, currency.code)}
            </span>
          </div>

          <div className="h-4"></div>

          {selectedMethod === 'card' && (
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Fee</span>
              <span className="font-medium text-gray-800">
                +{formatAmountWithCurrency(cardFee, currency.code)}
              </span>
            </div>
          )}

          {selectedMethod === 'paystand-network' && (
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Discount (1.00%)</span>
              <span className="font-medium text-gray-800">
                -{formatAmountWithCurrency(paystandDiscount, currency.code)}
              </span>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <span className="text-lg font-medium text-gray-700">
          Total Payable {currency.code}
        </span>
        <div className="text-right">
          <span className="text-xl font-bold text-[#1a365d]">
            {formatAmountWithCurrency(convertedTotalPayable, currency.code)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;