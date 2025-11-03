import React from 'react';
import { ArrowLeft } from 'lucide-react';
import MexicanTransferDetailsScreen from './MexicanTransferDetailsScreen';

interface MexicanBankTransferSimulationProps {
  onBack: () => void;
}

const MexicanBankTransferSimulation: React.FC<MexicanBankTransferSimulationProps> = ({ onBack }) => {
  // Calculate MXN amount based on USD amount and exchange rate
  const exchangeRate = 0.050909; // 1 MXN = 0.050909 USD
  const usdAmount = 11200;
  const mxnAmount = (usdAmount / exchangeRate).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const [recipientName, setRecipientName] = React.useState('Demo Store');
  const [selectedBank, setSelectedBank] = React.useState('BBVA México');
  const [accountNumber, setAccountNumber] = React.useState('234654321');
  const [clabe, setClabe] = React.useState('646017206881576205');
  const [showTransferDetails, setShowTransferDetails] = React.useState(false);

  if (showTransferDetails) {
    return <MexicanTransferDetailsScreen amount={mxnAmount} onBack={() => setShowTransferDetails(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="max-w-lg mx-auto p-6">
        <div className="flex items-center mb-6">
          <button 
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-semibold ml-4">Ingrese los datos del destinatario</h1>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg text-gray-500 mb-4">DETALLES DE LA CUENTA DEL DESTINATARIO</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-500 mb-1">Nombre del destinatario</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Seleccionar Banco</label>
                <div className="flex items-center justify-between p-3 border-b border-gray-300">
                  <span>{selectedBank}</span>
                  <span className="text-gray-400">›</span>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 mb-1">Número de cuenta</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-500 mb-1">CLABE</label>
                <input
                  type="text"
                  value={clabe}
                  onChange={(e) => setClabe(e.target.value)}
                  className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button 
            onClick={() => setShowTransferDetails(true)}
            className="w-full bg-red-500 text-white py-4 rounded-lg hover:bg-red-600 transition-colors"
          >
            SIGUIENTE
          </button>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <p className="text-blue-700">
              Por favor, verifique todos los detalles bancarios antes de continuar con la transferencia.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MexicanBankTransferSimulation;