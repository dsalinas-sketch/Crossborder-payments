import React, { useState } from 'react';
import BankOption from './BankOption';
import { BankOption as BankOptionType } from '../types';

interface BankSelectionProps {
  banks: BankOptionType[];
}

const BankSelection: React.FC<BankSelectionProps> = ({ banks }) => {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium mb-4">Select your Bank Account</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banks.map(bank => (
          <BankOption
            key={bank.id}
            bank={bank}
            selected={selectedBank === bank.id}
            onSelect={setSelectedBank}
          />
        ))}
      </div>
    </div>
  );
};

export default BankSelection;