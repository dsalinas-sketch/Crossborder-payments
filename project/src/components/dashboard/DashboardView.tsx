import React from 'react';
import { DollarSign, TrendingUp, Clock, AlertCircle } from 'lucide-react';

const DashboardView: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <DollarSign size={24} className="text-blue-600" />
            </div>
            <TrendingUp size={20} className="text-green-500" />
          </div>
          <h3 className="text-gray-500 text-sm mb-2">Total Payments</h3>
          <p className="text-2xl font-bold">$35,200.00</p>
          <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Clock size={24} className="text-yellow-600" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm mb-2">Pending Payments</h3>
          <p className="text-2xl font-bold">3</p>
          <p className="text-sm text-gray-600 mt-2">Due this week</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign size={24} className="text-green-600" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm mb-2">Completed Payments</h3>
          <p className="text-2xl font-bold">15</p>
          <p className="text-sm text-gray-600 mt-2">This month</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-full">
              <AlertCircle size={24} className="text-red-600" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm mb-2">Overdue Payments</h3>
          <p className="text-2xl font-bold">1</p>
          <p className="text-sm text-red-600 mt-2">Action required</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="font-medium">Payment Received</p>
                  <p className="text-sm text-gray-500">From Acme Corp</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">$11,200.00</p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Payment Methods</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-full mr-4">
                  <DollarSign size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Bank Transfer</p>
                  <p className="text-sm text-gray-500">Primary</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-800">Manage</button>
            </div>
            
            <button className="w-full text-center text-blue-600 hover:text-blue-800">
              + Add Payment Method
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;