import React, { useState } from 'react';
import { Globe, ArrowRight, Search, Building2, Info, Clock } from 'lucide-react';
import NewInternationalTransfer from './NewInternationalTransfer';

const GlobalPaymentsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewTransfer, setShowNewTransfer] = useState(false);

  const popularCountries = [
    { name: 'Canada', flag: '🇨🇦', currency: 'CAD', processingTime: '0-1 business days' },
    { name: 'Mexico', flag: '🇲🇽', currency: 'MXN', processingTime: '0-1 business days' },
    { name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', processingTime: '1-2 business days' },
    { name: 'European Union', flag: '🇪🇺', currency: 'EUR', processingTime: '1-2 business days' },
    { name: 'Australia', flag: '🇦🇺', currency: 'AUD', processingTime: '1-2 business days' },
    { name: 'Singapore', flag: '🇸🇬', currency: 'SGD', processingTime: '1-2 business days' }
  ];

  const recentTransfers = [
    { 
      recipient: 'Acme Corp',
      country: 'Canada',
      flag: '🇨🇦',
      amount: 'CAD 15,000.00',
      date: '2024-03-15',
      status: 'Completed'
    },
    {
      recipient: 'Global Industries',
      country: 'Mexico',
      flag: '🇲🇽',
      amount: 'MXN 250,000.00',
      date: '2024-03-14',
      status: 'Processing'
    },
    {
      recipient: 'Tech Solutions Ltd',
      country: 'United Kingdom',
      flag: '🇬🇧',
      amount: 'GBP 8,500.00',
      date: '2024-03-13',
      status: 'Completed'
    }
  ];

  if (showNewTransfer) {
    return <NewInternationalTransfer onClose={() => setShowNewTransfer(false)} />;
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Send Payments to Over 150 Countries Using Paystand Wallet
        </h1>
        <p className="text-gray-600">
          Fast, secure, and cost-effective international payments with real-time tracking
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Popular Destinations</h2>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search countries..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {popularCountries.map((country) => (
              <div
                key={country.name}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
                onClick={() => setShowNewTransfer(true)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{country.flag}</span>
                    <div>
                      <h3 className="font-medium">{country.name}</h3>
                      <p className="text-sm text-gray-500">{country.currency}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-blue-600">
                    <span className="text-sm mr-2">Send Money</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-600">
                  <Clock size={14} className="mr-1" />
                  <span>{country.processingTime}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-6 text-blue-600 hover:text-blue-700 flex items-center">
            <span>View all countries</span>
            <ArrowRight size={16} className="ml-2" />
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-6">Quick Stats</h2>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Monthly Transfer Volume</span>
                <span className="text-green-600">+12.5%</span>
              </div>
              <div className="text-2xl font-bold">$125,000.00</div>
            </div>

            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Active Recipients</span>
                <span className="text-green-600">+3</span>
              </div>
              <div className="text-2xl font-bold">28</div>
            </div>

            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Countries Reached</span>
                <Info size={16} className="text-gray-400" />
              </div>
              <div className="text-2xl font-bold">12</div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t">
            <button 
              onClick={() => setShowNewTransfer(true)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <Globe size={20} className="mr-2" />
              New International Transfer
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Recent Transfers</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recipient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentTransfers.map((transfer, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Building2 size={20} className="text-gray-400 mr-2" />
                      <span className="font-medium">{transfer.recipient}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-2xl mr-2">{transfer.flag}</span>
                      <span>{transfer.country}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">
                    {transfer.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {transfer.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      transfer.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {transfer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GlobalPaymentsView;