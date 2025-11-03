import React, { useState } from 'react';
import { FileText, ChevronDown, Search, Filter } from 'lucide-react';
import BlankPaymentView from './BlankPaymentView';

const PendingPaymentsView: React.FC = () => {
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);
  const [showPaymentFlow, setShowPaymentFlow] = useState(false);
  
  const pendingPayments = [
    {
      id: 'INV-2024-001',
      date: '2024-03-15',
      amount: 11200.00,
      status: 'Pending',
      customer: 'Acme Corp',
      dueDate: '2024-04-15'
    },
    {
      id: 'INV-2024-002',
      date: '2024-03-14',
      amount: 8500.00,
      status: 'Processing',
      customer: 'Global Industries',
      dueDate: '2024-04-14'
    },
    {
      id: 'INV-2024-003',
      date: '2024-03-13',
      amount: 15500.00,
      status: 'Pending',
      customer: 'Tech Solutions',
      dueDate: '2024-04-13'
    }
  ];

  const handleSelectInvoice = (invoiceId: string) => {
    setSelectedInvoices(prev => 
      prev.includes(invoiceId) 
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  const handleSelectAll = () => {
    if (selectedInvoices.length === pendingPayments.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(pendingPayments.map(payment => payment.id));
    }
  };

  const totalSelectedAmount = pendingPayments
    .filter(payment => selectedInvoices.includes(payment.id))
    .reduce((sum, payment) => sum + payment.amount, 0);

  const handlePaySelected = () => {
    // Check if Acme Corp invoice is selected
    if (selectedInvoices.includes('INV-2024-001')) {
      setShowPaymentFlow(true);
    }
  };

  if (showPaymentFlow) {
    return <BlankPaymentView />;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pending Payments</h1>
        <div className="flex items-center space-x-4">
          {selectedInvoices.length > 0 && (
            <div className="text-gray-600">
              Selected: ${totalSelectedAmount.toLocaleString()}
            </div>
          )}
          <button 
            onClick={handlePaySelected}
            className={`px-6 py-2 rounded-md transition-colors ${
              selectedInvoices.length > 0 
                ? 'bg-sky-500 text-white hover:bg-sky-600'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            disabled={selectedInvoices.length === 0}
          >
            Pay Selected
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-md flex items-center text-gray-700 hover:bg-gray-50">
            <Filter size={18} className="mr-2" />
            Filter
          </button>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search payments..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-64"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.length === pendingPayments.length}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-sky-500 focus:ring-sky-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Invoice ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pendingPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedInvoices.includes(payment.id)}
                      onChange={() => handleSelectInvoice(payment.id)}
                      className="rounded border-gray-300 text-sky-500 focus:ring-sky-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText size={18} className="text-gray-400 mr-2" />
                      {payment.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {payment.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    ${payment.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {payment.dueDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      payment.status === 'Pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-600 hover:text-blue-800">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing 1 to 3 of 3 entries
            </div>
            <div className="flex space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                Previous
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingPaymentsView;