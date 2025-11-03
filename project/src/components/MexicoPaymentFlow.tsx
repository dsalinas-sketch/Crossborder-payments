import React, { useState } from 'react';
import { ChevronRight, ArrowLeft, Copy, CheckCircle2, Building2 } from 'lucide-react';
import MexicanBankTransferSimulation from './MexicanBankTransferSimulation';

interface MexicoPaymentFlowProps {
  onBack: () => void;
  isAddFunds?: boolean;
}

const MexicoPaymentFlow: React.FC<MexicoPaymentFlowProps> = ({ onBack, isAddFunds = false }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [copied, setCopied] = React.useState<string | null>(null);
  const [showSimulation, setShowSimulation] = React.useState(false);

  // Calculate date 4 hours from now in PDT
  const dueDate = new Date();
  dueDate.setHours(dueDate.getHours() + 4);
  const dueDateStr = dueDate.toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
    timeZoneName: 'short'
  });

  // Exchange rate for MXN
  const exchangeRate = 0.050909; // 1 MXN = 0.050909 USD
  const usdAmount = 11200;
  const mxnAmount = (usdAmount / exchangeRate).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const paymentDetails = {
    clabe: '646017206881576205',
    amount: `${mxnAmount} MXN`,
    beneficiaryName: 'Demo Store',
    ...(isAddFunds ? {} : { referenceCode: 'F872352', paymentDue: dueDateStr })
  };

  if (showSimulation) {
    return <MexicanBankTransferSimulation onBack={() => setShowSimulation(false)} isAddFunds={isAddFunds} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Building2 size={28} className="text-[#1a365d]" />
            <span className="text-2xl font-bold text-[#1a365d] ml-2">paystand</span>
          </div>
          {!isAddFunds && (
            <button 
              onClick={() => setShowSimulation(true)}
              className="flex items-center text-blue-600 hover:text-blue-700"
            >
              <span className="mr-2">Simular transferencia bancaria</span>
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-6">
          <button onClick={onBack} className="hover:text-blue-600 transition-colors">
            {isAddFunds ? 'ADD FUNDS' : 'PAYMENT METHOD'}
          </button>
          <span>›</span>
          <span className="text-blue-600">PAY</span>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Complete su pago antes del {dueDateStr}</h2>
          <p className="text-gray-600 mt-2 text-center">
            Complete su pago con su aplicación bancaria mexicana preferida utilizando los siguientes detalles de pago.
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start">
          <CheckCircle2 className="text-green-500 mt-1 mr-3" size={20} />
          <div className="flex-1">
            <p className="text-gray-700">
              Una copia de estas instrucciones de transferencia ha sido enviada a{' '}
              <span className="font-medium">john.smith@gmail.com</span>.
            </p>
          </div>
          <button className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">Dismiss</span>
            <Copy size={20} />
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Pago por transferencia bancaria</h3>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              Esperando su pago
            </span>
          </div>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Monto a transferir</span>
              <span className="font-semibold">{paymentDetails.amount}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Fecha límite de pago</span>
              <span className="font-semibold">{paymentDetails.paymentDue}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-medium mb-4">Instrucciones únicas de transferencia para este pago</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">CLABE</span>
                  <p className="font-medium">{paymentDetails.clabe}</p>
                </div>
                <button
                  onClick={() => handleCopy(paymentDetails.clabe, 'clabe')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  {copied === 'clabe' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-600">Nombre del beneficiario</span>
                  <p className="font-medium">{paymentDetails.beneficiaryName}</p>
                </div>
                <button
                  onClick={() => handleCopy(paymentDetails.beneficiaryName, 'beneficiary')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  {copied === 'beneficiary' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>

              {!isAddFunds && paymentDetails.referenceCode && (
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm text-gray-600">Código de referencia</span>
                    <div className="relative inline-block">
                      <p className="font-medium">{paymentDetails.referenceCode}</p>
                      <div className="absolute -inset-1 border-2 border-red-500 rounded-full pointer-events-none"></div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(paymentDetails.referenceCode, 'reference')}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    {copied === 'reference' ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                  </button>
                </div>
              )}

              <div>
                <span className="text-sm text-gray-600">Fecha límite de pago</span>
                <p className="font-medium">{paymentDetails.paymentDue}</p>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                <Copy size={18} />
                Copiar enlace
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                Guardar como PDF
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                Enviar detalles
              </button>
            </div>
          </div>
        </div>

        <div className="text-gray-600 text-sm">
          <p className="font-medium mb-2">No se aceptan transferencias internacionales vía SWIFT.</p>
          <p>Serán rechazadas automáticamente y usted será responsable de cualquier cargo incurrido.</p>
        </div>
      </div>
    </div>
  );
};

export default MexicoPaymentFlow;