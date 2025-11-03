import React from 'react';
import Header from './components/Header';
import Breadcrumb from './components/Breadcrumb';
import PaymentMethodSelection from './components/PaymentMethodSelection';
import PaymentSummary from './components/PaymentSummary';
import Footer from './components/Footer';
import { bankOptions, paymentMethods, paymentSummary } from './data/mockData';
import { useState } from 'react';

function App() {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const breadcrumbItems = [
    { label: 'INVOICES', href: '#' },
    { label: 'PAYMENT METHOD', href: '#' },
    { label: 'PAY', active: true }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header onCurrencyChange={setSelectedCurrency} />
      
      <main className="flex-grow container mx-auto px-4 py-6">
        <Breadcrumb items={breadcrumbItems} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PaymentMethodSelection 
              methods={paymentMethods} 
              banks={bankOptions}
              selectedCurrency={selectedCurrency}
              onMethodSelect={setSelectedMethod}
            />
          </div>
          
          <div className="lg:col-span-1">
            <PaymentSummary 
              summary={paymentSummary} 
              selectedCurrency={selectedCurrency}
              selectedMethod={selectedMethod} 
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;