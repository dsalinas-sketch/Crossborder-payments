import React, { useState } from 'react';
import { Download, Plus, ChevronDown, Building2, Bitcoin } from 'lucide-react';
import AddFundsOptions from './AddFundsOptions';

const WalletView: React.FC = () => {
  const [showAddFunds, setShowAddFunds] = useState(false);
  
  const currencies = [
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸', balance: '20,000.00', active: '1 active' },
    { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', balance: '20,000.00', active: '' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺', balance: '10,000.00', active: '' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧', balance: '0.00', active: '' },
    { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', balance: '250,000.00', active: '' },
    { code: 'PSUSD', name: 'Paystand USD (PSUSD)', flag: <img src="https://raw.githubusercontent.com/paystand/paystand-icons/main/paystand-icon.png" alt="Paystand" className="w-6 h-6" />, balance: '0.00', active: '' },
    { code: 'BTC', name: 'Bitcoin', flag: <Bitcoin size={24} className="text-[#f7931a]" />, balance: '0.00', active: '' }
  ];

  // Calculate total balance in USD
  const calculateTotalUSD = () => {
    const exchangeRates = {
      USD: 1.0,
      CAD: 0.722581,
      EUR: 1.140051,
      GBP: 1.27,
      MXN: 0.050909,
      PSUSD: 1.0,
      BTC: 0.0
    };

    return currencies.reduce((total, currency) => {
      const balance = parseFloat(currency.balance.replace(/,/g, ''));
      return total + (balance * exchangeRates[currency.code as keyof typeof exchangeRates]);
    }, 0);
  };

  const totalBalanceUSD = calculateTotalUSD().toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const currentTime = new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short'
  });

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">${totalBalanceUSD} USD</h1>
          <p className="text-gray-500 text-sm">Your total balance estimate in USD at {currentTime}</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-purple-600 border border-purple-600 rounded-md hover:bg-purple-50">
            <Download size={18} />
            Export
          </button>
          <button 
            onClick={() => setShowAddFunds(true)}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Add funds
          </button>
          <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">
            Convert
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">
            Send money
          </button>
        </div>
      </div>

      {/* Balances Table */}
      <div className="bg-white rounded-lg shadow flex-1 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Balances</h2>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-gray-50">
                <tr className="text-left">
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Currency</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Global Accounts</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase text-right">
                    Available Balance
                    <button className="ml-2 text-purple-600 hover:text-purple-700">
                      <ChevronDown size={16} />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase w-10"></th>
                </tr>
              </thead>
              <tbody>
                {currencies.map((currency) => (
                  <tr key={currency.code} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">
                          {typeof currency.flag === 'string' ? currency.flag : currency.flag}
                        </span>
                        <div>
                          <div className="font-medium">{currency.code}</div>
                          <div className="text-sm text-gray-500">{currency.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-purple-600">{currency.active}</td>
                    <td className="px-6 py-4 text-right">
                      {currency.balance} {currency.code}
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-gray-400 hover:text-gray-600">
                        <ChevronDown size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showAddFunds && <AddFundsOptions onClose={() => setShowAddFunds(false)} />}
    </div>
  );
};

export default WalletView;