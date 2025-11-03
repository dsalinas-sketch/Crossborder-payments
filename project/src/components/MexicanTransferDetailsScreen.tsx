import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import MexicanPaymentConfirmation from './MexicanPaymentConfirmation';

interface MexicanTransferDetailsScreenProps {
  onBack: () => void;
  amount: string;
}

const MexicanTransferDetailsScreen: React.FC<MexicanTransferDetailsScreenProps> = ({ onBack, amount }) => {
  const [showConfirmation, setShowConfirmation] = React.useState(false);

  if (showConfirmation) {
    return <MexicanPaymentConfirmation amount={amount} onBack={() => setShowConfirmation(false)} />;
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
          <h1 className="text-2xl font-semibold ml-4">Transferencia a Bancos Mexicanos</h1>
        </div>

        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-500 text-xl">×</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-16 bg-gray-200 rounded"></div>
                  <ChevronRight className="text-gray-400" size={20} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 mt-6">
            <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
              <span className="text-pink-500 font-semibold">PF</span>
            </div>
            <div>
              <h3 className="font-medium">BBVA México</h3>
              <p className="text-gray-600">Cuenta 234654321</p>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-6 text-white">
            <p className="text-gray-400 mb-2">El destinatario recibe</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl">MXN</span>
              <span className="text-2xl">{amount}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Autorizado</span>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Restante</span>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>
            <button className="text-gray-600 underline">Cambiar límite</button>
          </div>

          <div className="mt-6">
            <h4 className="text-gray-600 mb-2">COMISIÓN POR SERVICIO</h4>
            <div className="flex items-center">
              <span className="text-pink-500 mr-2">$</span>
              <div className="h-4 w-16 bg-gray-200 rounded"></div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-gray-900">Motivo de la transferencia</h4>
              <button className="flex items-center text-gray-600">
                Otros
                <ChevronRight size={20} className="ml-1" />
              </button>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-gray-600 mb-2">Agregar comentarios para el destinatario</label>
            <div className="relative inline-block">
              <input
                type="text"
                value="F872352"
                readOnly
                className="w-full p-3 border-b border-gray-300 focus:border-gray-600 outline-none"
              />
              <div className="absolute -inset-1 border-2 border-red-500 rounded-full pointer-events-none"></div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button 
            onClick={() => setShowConfirmation(true)}
            className="w-full bg-red-500 text-white py-4 rounded-lg hover:bg-red-600 transition-colors"
          >
            SIGUIENTE
          </button>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <p className="text-blue-700">
              Por favor, verifique todos los detalles antes de proceder con la transferencia bancaria.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MexicanTransferDetailsScreen;