import React, { useState } from 'react';
import { DollarSign, TrendingUp, AlertCircle, CreditCard, ChevronRight, Info } from 'lucide-react';

const PaystandCreditView: React.FC = () => {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestAmount, setRequestAmount] = useState('');

  const creditInfo = {
    approvedCredit: 50000,
    usedCredit: 10000,
    availableCredit: 40000,
    interestRate: 3.0,
    nextPaymentDate: '2024-04-15',
    nextPaymentAmount: 12500
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle credit request submission
    setShowRequestForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Paystand Credit</h1>
        {!showRequestForm && (
          <button
            onClick={() => setShowRequestForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            Request Credit
            <ChevronRight size={20} className="ml-2" />
          </button>
        )}
      </div>

      {showRequestForm ? (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Request Additional Credit</h2>
            <button
              onClick={() => setShowRequestForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleRequestSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Requested Amount (USD)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">$</span>
                <input
                  type="number"
                  value={requestAmount}
                  onChange={(e) => setRequestAmount(e.target.value)}
                  className="pl-8 pr-4 py-2 w-full border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purpose of Credit
              </label>
              <select className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Working Capital</option>
                <option>Equipment Purchase</option>
                <option>Inventory Finance</option>
                <option>Business Expansion</option>
              </select>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg flex items-start">
              <Info size={20} className="text-blue-500 mt-1 mr-2" />
              <p className="text-sm text-blue-700">
                Credit requests are typically reviewed within 2-3 business days. We'll notify you via email once a decision has been made.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setShowRequestForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <DollarSign size={24} className="text-green-600" />
                </div>
                <TrendingUp size={20} className="text-green-500" />
              </div>
              <h3 className="text-gray-500 text-sm mb-2">Approved Credit</h3>
              <p className="text-2xl font-bold">${creditInfo.approvedCredit.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <CreditCard size={24} className="text-blue-600" />
                </div>
              </div>
              <h3 className="text-gray-500 text-sm mb-2">Used Credit</h3>
              <p className="text-2xl font-bold">${creditInfo.usedCredit.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <DollarSign size={24} className="text-purple-600" />
                </div>
              </div>
              <h3 className="text-gray-500 text-sm mb-2">Available Credit</h3>
              <p className="text-2xl font-bold">${creditInfo.availableCredit.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <TrendingUp size={24} className="text-orange-600" />
                </div>
              </div>
              <h3 className="text-gray-500 text-sm mb-2">Interest Rate</h3>
              <p className="text-2xl font-bold">{creditInfo.interestRate}%</p>
              <p className="text-sm text-gray-500">Annual Rate</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Credit Utilization</h2>
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                      {Math.round((creditInfo.usedCredit / creditInfo.approvedCredit) * 100)}% Used
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                  <div
                    style={{ width: `${(creditInfo.usedCredit / creditInfo.approvedCredit) * 100}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Used: ${creditInfo.usedCredit.toLocaleString()}</span>
                  <span>Available: ${creditInfo.availableCredit.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Next Payment</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Due Date</span>
                  <span className="font-medium">{creditInfo.nextPaymentDate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Amount Due</span>
                  <span className="font-medium">${creditInfo.nextPaymentAmount.toLocaleString()}</span>
                </div>
                <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Make Payment
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
              <h2 className="text-lg font-semibold mb-4">Payment History</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {[
                      {
                        date: '2024-03-15',
                        description: 'Monthly Payment',
                        amount: 12500,
                        status: 'Completed'
                      },
                      {
                        date: '2024-02-15',
                        description: 'Monthly Payment',
                        amount: 12500,
                        status: 'Completed'
                      },
                      {
                        date: '2024-01-15',
                        description: 'Monthly Payment',
                        amount: 12500,
                        status: 'Completed'
                      }
                    ].map((payment, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {payment.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {payment.description}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${payment.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PaystandCreditView;