import React, { useState } from 'react';
import { ChevronDown, Info, Calendar, Building2, X } from 'lucide-react';
import BusinessDocumentUpload from './BusinessDocumentUpload';

interface BusinessDetailsFormProps {
  selectedCountry: string;
  onBack: () => void;
}

interface FormData {
  entityType: string;
  legalEntityName: string;
  ein: string;
  address: string;
  addressLine2: string;
  city: string;
  state: string;
  zipCode: string;
  stateOfIncorporation: string;
  formationDate: string;
  tradingName: string;
}

const BusinessDetailsForm: React.FC<BusinessDetailsFormProps> = ({ selectedCountry, onBack }) => {
  const [showEntityDropdown, setShowEntityDropdown] = useState(false);
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showIncorporationDropdown, setShowIncorporationDropdown] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showDocumentUpload, setShowDocumentUpload] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    entityType: 'Company',
    legalEntityName: 'Acme Corporation',
    ein: '12-3456789',
    address: '123 Business Ave',
    addressLine2: 'Suite 100',
    city: 'San Francisco',
    state: 'California',
    zipCode: '94105',
    stateOfIncorporation: 'Delaware',
    formationDate: '2024-01-01',
    tradingName: ''
  });

  const entityTypes = ['Company', 'Sole Proprietorship', 'Partnership', 'LLC', 'Non-Profit'];
  const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAndNext = () => {
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    setShowConfirmation(false);
    setShowDocumentUpload(true);
  };

  if (showDocumentUpload) {
    return <BusinessDocumentUpload onBack={() => setShowDocumentUpload(false)} />;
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
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Business details</h2>
              <p className="text-gray-600">
                Before we get started, we need to confirm some of your business details. Depending on
                the entity type, you might also be required to provide relevant business documents.
              </p>
              <p className="text-gray-600 mt-4">
                Please note that we do not support businesses with shares held in the form of bearer
                shares. By continuing, you are confirming that your business does not include such shares.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Entity type
                  <span className="text-gray-500 text-sm ml-2">Unsure about your entity type?</span>
                </label>
                <div className="relative">
                  <button
                    className="w-full flex items-center justify-between p-4 border rounded-lg hover:border-gray-300"
                    onClick={() => setShowEntityDropdown(!showEntityDropdown)}
                  >
                    <span>{formData.entityType}</span>
                    <ChevronDown className="text-gray-400" />
                  </button>
                  {showEntityDropdown && (
                    <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg">
                      {entityTypes.map((type) => (
                        <button
                          key={type}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50"
                          onClick={() => {
                            handleInputChange('entityType', type);
                            setShowEntityDropdown(false);
                          }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Your business details</h3>
                <p className="text-gray-600 mb-6">Please provide the following details to help us verify your business.</p>

                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Legal entity name</label>
                    <input
                      type="text"
                      value={formData.legalEntityName}
                      onChange={(e) => handleInputChange('legalEntityName', e.target.value)}
                      className="w-full p-4 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Employer identification number (EIN)
                    </label>
                    <input
                      type="text"
                      value={formData.ein}
                      onChange={(e) => handleInputChange('ein', e.target.value)}
                      className="w-full p-4 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Country or region</label>
                    <input
                      type="text"
                      value={selectedCountry}
                      disabled
                      className="w-full p-4 border rounded-lg bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Principal place of business address
                      <Info size={16} className="inline-block ml-2 text-gray-400" />
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Enter street address to search"
                      className="w-full p-4 border rounded-lg mb-4"
                    />
                    <input
                      type="text"
                      value={formData.addressLine2}
                      onChange={(e) => handleInputChange('addressLine2', e.target.value)}
                      placeholder="Apt., suite, building #, etc."
                      className="w-full p-4 border rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">City</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="w-full p-4 border rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">State</label>
                      <div className="relative">
                        <button
                          className="w-full flex items-center justify-between p-4 border rounded-lg"
                          onClick={() => setShowStateDropdown(!showStateDropdown)}
                        >
                          <span>{formData.state || 'Select'}</span>
                          <ChevronDown className="text-gray-400" />
                        </button>
                        {showStateDropdown && (
                          <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {states.map((state) => (
                              <button
                                key={state}
                                className="w-full text-left px-4 py-3 hover:bg-gray-50"
                                onClick={() => {
                                  handleInputChange('state', state);
                                  setShowStateDropdown(false);
                                }}
                              >
                                {state}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">ZIP code</label>
                      <input
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        className="w-full p-4 border rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">State of incorporation</label>
                    <div className="relative">
                      <button
                        className="w-full flex items-center justify-between p-4 border rounded-lg"
                        onClick={() => setShowIncorporationDropdown(!showIncorporationDropdown)}
                      >
                        <span>{formData.stateOfIncorporation || 'Select'}</span>
                        <ChevronDown className="text-gray-400" />
                      </button>
                      {showIncorporationDropdown && (
                        <div className="absolute z-10 w-full mt-2 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                          {states.map((state) => (
                            <button
                              key={state}
                              className="w-full text-left px-4 py-3 hover:bg-gray-50"
                              onClick={() => {
                                handleInputChange('stateOfIncorporation', state);
                                setShowIncorporationDropdown(false);
                              }}
                            >
                              {state}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Formation date
                      <Info size={16} className="inline-block ml-2 text-gray-400" />
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={formData.formationDate}
                        onChange={(e) => handleInputChange('formationDate', e.target.value)}
                        className="w-full p-4 border rounded-lg"
                      />
                      <Calendar className="absolute right-4 top-4 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Trading name
                      <span className="text-gray-500 ml-2">Optional</span>
                    </label>
                    <p className="text-gray-600 text-sm mb-4">
                      If your business has trading names, please add all of them below.
                    </p>
                    <button className="flex items-center text-blue-600 hover:text-blue-700">
                      <span className="text-xl mr-2">+</span>
                      Add a trading name
                    </button>
                  </div>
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
              onClick={handleSaveAndNext}
              className="px-8 py-4 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Save & Next
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-lg w-full mx-4">
            <div className="flex justify-end mb-4">
              <button onClick={() => setShowConfirmation(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Confirm your entity information
            </h2>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-8">
              <div className="flex items-start">
                <Info size={20} className="text-blue-500 mt-1 mr-3" />
                <p className="text-gray-700">
                  Please confirm that your entity information is correct. You will
                  not be able to change the entity information after this step.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-600 text-sm">Legal entity name</h3>
                <p className="font-medium">{formData.legalEntityName}</p>
              </div>

              <div>
                <h3 className="text-gray-600 text-sm">EIN</h3>
                <p className="font-medium">{formData.ein}</p>
              </div>

              <div>
                <h3 className="text-gray-600 text-sm">Principal place of business address</h3>
                <p className="font-medium">
                  {formData.address}
                  {formData.addressLine2 && <>, {formData.addressLine2}</>}
                  <br />
                  {formData.city}, {formData.state} {formData.zipCode}
                  <br />
                  {selectedCountry}
                </p>
              </div>

              <div>
                <h3 className="text-gray-600 text-sm">State of incorporation</h3>
                <p className="font-medium">{formData.stateOfIncorporation}</p>
              </div>

              <div>
                <h3 className="text-gray-600 text-sm">Formation date</h3>
                <p className="font-medium">{formData.formationDate}</p>
              </div>
            </div>
            
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessDetailsForm;