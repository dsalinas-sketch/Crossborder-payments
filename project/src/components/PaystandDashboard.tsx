import React, { useState } from 'react';
import PaystandLayout from './PaystandLayout';
import DashboardView from './dashboard/DashboardView';
import WalletView from './dashboard/WalletView';
import PendingPaymentsView from './dashboard/PendingPaymentsView';
import ReportsView from './dashboard/ReportsView';
import SettingsView from './dashboard/SettingsView';
import BlankPaymentView from './dashboard/BlankPaymentView';
import PaystandCreditView from './dashboard/PaystandCreditView';
import GlobalPaymentsView from './dashboard/GlobalPaymentsView';

interface PaystandDashboardProps {
  onBack?: () => void;
  fromPaymentMethod?: boolean;
}

const PaystandDashboard: React.FC<PaystandDashboardProps> = ({ onBack, fromPaymentMethod = false }) => {
  const [currentView, setCurrentView] = useState<string>(fromPaymentMethod ? 'blank-payment' : 'pending-payments');

  const handleMenuSelect = (view: string) => {
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'wallet':
        return <WalletView />;
      case 'pending-payments':
        return <PendingPaymentsView />;
      case 'global-payments':
        return <GlobalPaymentsView />;
      case 'paystand-credit':
        return <PaystandCreditView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      case 'blank-payment':
        return <BlankPaymentView />;
      default:
        return <PendingPaymentsView />;
    }
  };

  return (
    <PaystandLayout onBack={onBack} onMenuSelect={handleMenuSelect} selectedView={currentView}>
      {renderView()}
    </PaystandLayout>
  );
};

export default PaystandDashboard;