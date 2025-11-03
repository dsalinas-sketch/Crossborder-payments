import React from 'react';
import { BankOption as BankOptionType } from '../types';
import clsx from 'clsx';

interface BankOptionProps {
  bank: BankOptionType;
  selected: boolean;
  onSelect: (id: string) => void;
}

const BankOption: React.FC<BankOptionProps> = ({ bank, selected, onSelect }) => {
  return (
    <div
      className={clsx(
        "p-4 border rounded-md cursor-pointer flex items-center justify-between transition-all",
        selected 
          ? "border-blue-500 bg-blue-50" 
          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
      )}
      onClick={() => onSelect(bank.id)}
    >
      <span className="text-sm truncate">{bank.name}</span>
      <span className="text-xl">{bank.logo}</span>
    </div>
  );
};

export default BankOption;