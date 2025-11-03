import React, { useState } from 'react';
import InternationalTransferFlow from './InternationalTransferFlow';

const CountrySelection: React.FC = () => {
  const [showInternationalFlow, setShowInternationalFlow] = useState(false);

  const handleContinue = () => {
    setShowInternationalFlow(true);
  };

  const handleBack = () => {
    setShowInternationalFlow(false);
  };

  if (showInternationalFlow) {
    return <InternationalTransferFlow onBack={handleBack} />;
  }

  return (
    <div className="mt-6">
      <button
        onClick={handleContinue}
        className="w-full bg-[#1a365d] text-white py-2 px-4 rounded-md hover:bg-[#152a4a] transition-colors"
      >
        Continue
      </button>
    </div>
  );
};

export default CountrySelection;