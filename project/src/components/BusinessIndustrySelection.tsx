import React, { useState } from 'react';
import { Building2, Search, ChevronDown } from 'lucide-react';
import BusinessProductDescription from './BusinessProductDescription';

interface BusinessIndustrySelectionProps {
  onBack: () => void;
}

const BusinessIndustrySelection: React.FC<BusinessIndustrySelectionProps> = ({ onBack }) => {
  const [mainIndustry, setMainIndustry] = useState('');
  const [additionalIndustry, setAdditionalIndustry] = useState('');
  const [showMainIndustryDropdown, setShowMainIndustryDropdown] = useState(false);
  const [showAdditionalIndustryDropdown, setShowAdditionalIndustryDropdown] = useState(false);
  const [mainIndustrySearch, setMainIndustrySearch] = useState('');
  const [additionalIndustrySearch, setAdditionalIndustrySearch] = useState('');
  const [showProductDescription, setShowProductDescription] = useState(false);

  const industries = [
    'Accommodation and Food Services',
    'Administrative and Support Services',
    'Agriculture, Forestry and Fishing',
    'Arts and Entertainment',
    'Construction',
    'Education and Training',
    'Financial and Insurance Services',
    'Healthcare and Social Assistance',
    'Information Media and Telecommunications',
    'Manufacturing',
    'Mining',
    'Professional, Scientific and Technical Services',
    'Real Estate Services',
    'Retail Trade',
    'Transport, Postal and Warehousing',
    'Wholesale Trade'
  ];

  const filteredMainIndustries = industries.filter(industry =>
    industry.toLowerCase().includes(mainIndustrySearch.toLowerCase())
  );

  const filteredAdditionalIndustries = industries.filter(industry =>
    industry.toLowerCase().includes(additionalIndustrySearch.toLowerCase()) &&
    industry !== mainIndustry
  );

  if (showProductDescription) {
    return <BusinessProductDescription onBack={() => setShowProductDescription(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen p-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center mb-8">
            <Building2 size={32} className="text-[#1a365d] mr-2" />
            <span className="text-2xl font-bold text-[#1a365d]">paystand</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">Verify Your Account</h1>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">What industry is your business in?</h2>
              <p className="text-gray-600">
                Please select the main industry your business operates in. To ensure smooth processing of
                your application, please also include any additional industry that makes up more than 40%
                of your total revenue.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Main Industry</label>
                <div className="relative">
                  <div
                    className="w-full flex items-center p-4 border rounded-lg cursor-pointer hover:border-gray-300"
                    onClick={() => setShowMainIndustryDropdown(true)}
                  >
                    <Search size={20} className="text-gray-400 mr-2" />
                    {mainIndustry || (
                      <span className="text-gray-500">Select or type to search</span>
                    )}
                    <ChevronDown size={20} className="text-gray-400 ml-auto" />
                  </div>

                  {showMainIndustryDropdown && (
                    <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg">
                      <div className="p-2">
                        <div className="relative">
                          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
                          <input
                            type="text"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg"
                            placeholder="Search industries..."
                            value={mainIndustrySearch}
                            onChange={(e) => setMainIndustrySearch(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {filteredMainIndustries.map((industry) => (
                          <button
                            key={industry}
                            className="w-full text-left px-4 py-3 hover:bg-gray-50"
                            onClick={() => {
                              setMainIndustry(industry);
                              setShowMainIndustryDropdown(false);
                              setMainIndustrySearch('');
                            }}
                          >
                            {industry}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Additional industry
                  <span className="text-gray-500 ml-2">(if applicable)</span>
                </label>
                <div className="relative">
                  <div
                    className="w-full flex items-center p-4 border rounded-lg cursor-pointer hover:border-gray-300"
                    onClick={() => setShowAdditionalIndustryDropdown(true)}
                  >
                    <Search size={20} className="text-gray-400 mr-2" />
                    {additionalIndustry || (
                      <span className="text-gray-500">Select or type to search</span>
                    )}
                    <ChevronDown size={20} className="text-gray-400 ml-auto" />
                  </div>

                  {showAdditionalIndustryDropdown && (
                    <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg">
                      <div className="p-2">
                        <div className="relative">
                          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
                          <input
                            type="text"
                            className="w-full pl-10 pr-4 py-2 border rounded-lg"
                            placeholder="Search industries..."
                            value={additionalIndustrySearch}
                            onChange={(e) => setAdditionalIndustrySearch(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {filteredAdditionalIndustries.map((industry) => (
                          <button
                            key={industry}
                            className="w-full text-left px-4 py-3 hover:bg-gray-50"
                            onClick={() => {
                              setAdditionalIndustry(industry);
                              setShowAdditionalIndustryDropdown(false);
                              setAdditionalIndustrySearch('');
                            }}
                          >
                            {industry}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center">
            <button 
              onClick={onBack}
              className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back
            </button>
            <button 
              onClick={() => setShowProductDescription(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                mainIndustry
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!mainIndustry}
            >
              Save & Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessIndustrySelection;