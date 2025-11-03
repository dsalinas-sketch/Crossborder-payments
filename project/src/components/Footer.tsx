import React from 'react';
import { Building2, Shield } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-4 px-6 border-t border-gray-200 mt-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <div className="flex items-center mb-3 md:mb-0">
          <span className="mr-2">Powered by</span>
          <div className="flex items-center">
            <Building2 size={18} className="text-[#1a365d] mr-1" />
            <span className="font-bold text-[#1a365d]">paystand</span>
          </div>
          <span className="mx-3">•</span>
          <span>Contact <a href="mailto:sales@paystand.com" className="text-blue-600 hover:underline">sales@paystand.com</a> to modernize your payments today.</span>
        </div>
        <div className="flex items-center">
          <Shield size={16} className="mr-2 text-green-600" />
          <span className="text-green-700 font-medium">SECURE TRANSACTION</span>
        </div>
        <div className="text-xs mt-3 md:mt-0">
          © Paystand Inc. 2022. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;