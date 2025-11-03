import React, { useState, useRef, useEffect } from 'react';
import { Building2, Search, X, ChevronDown } from 'lucide-react';
import BusinessOwner from './BusinessOwner';

interface BusinessLocationsProps {
  onBack: () => void;
}

interface Country {
  code: string;
  name: string;
  flag: string;
}

const BusinessLocations: React.FC<BusinessLocationsProps> = ({ onBack }) => {
  const [selectedCountries, setSelectedCountries] = useState<Country[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showOwner, setShowOwner] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const countries: Country[] = [
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
    { code: 'PE', name: 'Peru', flag: '🇵🇪' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !selectedCountries.some(selected => selected.code === country.code)
  );

  const handleCountrySelect = (country: Country) => {
    if (selectedCountries.length < 5) {
      setSelectedCountries([...selectedCountries, country]);
    }
    setSearchQuery('');
  };

  const handleCountryRemove = (countryCode: string) => {
    setSelectedCountries(selectedCountries.filter(country => country.code !== countryCode));
  };

  if (showOwner) {
    return <BusinessOwner onBack={() => setShowOwner(false)} />;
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
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Select where you do business</h2>
              <p className="text-gray-600 mb-4">
                Select up to 5 primary locations that your business has direct or indirect connections to.
              </p>
              <p className="text-gray-600">Which locations should I select?</p>
            </div>

            <div className="relative" ref={dropdownRef}>
              <div
                className="w-full min-h-[56px] p-2 border rounded-lg cursor-pointer hover:border-gray-300"
                onClick={() => setShowDropdown(true)}
              >
                <div className="flex flex-wrap gap-2">
                  {selectedCountries.map(country => (
                    <div
                      key={country.code}
                      className="flex items-center bg-gray-100 rounded-md px-2 py-1"
                    >
                      <span className="mr-2">{country.flag}</span>
                      <span>{country.name}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCountryRemove(country.code);
                        }}
                        className="ml-2 text-gray-500 hover:text-gray-700"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                  {selectedCountries.length === 0 && (
                    <div className="flex items-center text-gray-500">
                      <Search size={20} className="mr-2" />
                      <span>Select or type to search</span>
                      <ChevronDown size={20} className="ml-auto" />
                    </div>
                  )}
                </div>
              </div>

              {showDropdown && (
                <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg">
                  <div className="p-2">
                    <div className="relative">
                      <Search size={20} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        className="w-full pl-10 pr-4 py-2 border rounded-lg"
                        placeholder="Search countries..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {filteredCountries.map((country) => (
                      <button
                        key={country.code}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center"
                        onClick={() => {
                          handleCountrySelect(country);
                          if (selectedCountries.length === 4) {
                            setShowDropdown(false);
                          }
                        }}
                      >
                        <span className="text-2xl mr-3">{country.flag}</span>
                        <span>{country.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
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
              onClick={() => setShowOwner(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                selectedCountries.length > 0
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={selectedCountries.length === 0}
            >
              Save & Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessLocations;