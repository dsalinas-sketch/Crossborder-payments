import React, { ReactNode } from 'react';
import { Building2, ArrowLeftRight, Wallet, FileText, Settings, BarChart3, ChevronDown, Globe, CreditCard } from 'lucide-react';

interface PaystandLayoutProps {
  children: ReactNode;
  onBack?: () => void;
  onMenuSelect: (view: string) => void;
  selectedView: string;
}

const PaystandLayout: React.FC<PaystandLayoutProps> = ({ children, onBack, onMenuSelect, selectedView }) => {
  const menuItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
    { id: 'pending-payments', icon: ArrowLeftRight, label: 'Pending Payments' },
    { id: 'global-payments', icon: Globe, label: 'Global Payments' },
    { id: 'paystand-credit', icon: CreditCard, label: 'Paystand Credit' },
    { id: 'reports', icon: BarChart3, label: 'Reports' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="flex h-screen">
      {/* Left Frame - Menu */}
      <div className="w-64 bg-[#1a2542] text-white min-h-screen">
        <div className="p-4 border-b border-gray-700">
          <button 
            onClick={onBack}
            className="flex items-center text-white hover:text-gray-300 transition-colors"
          >
            <span className="text-lg">← Payment Method</span>
          </button>
        </div>

        <div className="p-2">
          {/* Paystand Logo and Name */}
          <div className="flex items-center p-3 mb-2">
            <Building2 size={24} className="text-[#3498db] mr-2" />
            <span className="text-lg font-semibold text-white">paystand</span>
          </div>

          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onMenuSelect(item.id)}
              className={`flex items-center w-full p-3 text-gray-300 hover:bg-gray-800 rounded ${
                selectedView === item.id ? 'bg-[#3498db] text-white' : ''
              }`}
            >
              <item.icon size={20} className="mr-3" />
              <span>{item.label}</span>
              {['reports', 'settings'].includes(item.id) && (
                <ChevronDown size={20} className="ml-auto" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Right Frame - Content Area */}
      <div className="flex-1 bg-white overflow-auto">
        {children}
      </div>
    </div>
  );
};

export default PaystandLayout;