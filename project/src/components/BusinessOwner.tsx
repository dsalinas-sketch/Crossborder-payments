import React, { useState } from 'react';
import { Building2, PencilLine, Trash2, Plus } from 'lucide-react';
import BusinessOwnerSelection from './BusinessOwnerSelection';

interface BusinessOwnerProps {
  onBack: () => void;
}

interface Owner {
  id: string;
  name: string;
  type: 'beneficial_owner' | 'controlling_person' | 'both';
}

const BusinessOwner: React.FC<BusinessOwnerProps> = ({ onBack }) => {
  const [owners, setOwners] = useState<Owner[]>([
    { id: '1', name: 'John Smith', type: 'beneficial_owner' }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newOwner, setNewOwner] = useState({ name: '', type: 'beneficial_owner' });
  const [thirdPartyShares, setThirdPartyShares] = useState<'yes' | 'no' | null>(null);
  const [showSelection, setShowSelection] = useState(false);

  const handleAddOwner = () => {
    if (newOwner.name.trim()) {
      setOwners([...owners, { ...newOwner, id: Math.random().toString() }]);
      setNewOwner({ name: '', type: 'beneficial_owner' });
      setShowAddForm(false);
    }
  };

  const handleRemoveOwner = (id: string) => {
    setOwners(owners.filter(owner => owner.id !== id));
  };

  const getOwnerTypeLabel = (type: string) => {
    switch (type) {
      case 'beneficial_owner':
        return 'Beneficial owner';
      case 'controlling_person':
        return 'Controlling person';
      case 'both':
        return 'Beneficial owner & Controlling person';
      default:
        return '';
    }
  };

  if (showSelection) {
    return <BusinessOwnerSelection onBack={() => setShowSelection(false)} />;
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
            <h2 className="text-xl font-semibold text-gray-900 mb-4">List of business owners</h2>
            
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                We are required to verify the identity of <span className="font-medium">all beneficial owners</span> and{' '}
                <span className="font-medium">one controlling person</span> of your business. A beneficial owner is someone 
                who directly or indirectly owns 25% or more of your business. A controlling person is someone with significant 
                responsibility to control, manage or direct your business (typically a CEO, senior executive officer or equivalent).
              </p>
              <p className="text-gray-600">
                Please add all relevant individuals below. If some individuals meet both definition, select one of them 
                as "Beneficial owner & Controlling person".
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {owners.map(owner => (
                <div key={owner.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{owner.name}</h3>
                    <p className="text-gray-600">{getOwnerTypeLabel(owner.type)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="text-gray-400 hover:text-gray-600">
                      <PencilLine size={20} />
                    </button>
                    <button 
                      onClick={() => handleRemoveOwner(owner.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}

              {showAddForm ? (
                <div className="border rounded-lg p-4">
                  <input
                    type="text"
                    value={newOwner.name}
                    onChange={(e) => setNewOwner({ ...newOwner, name: e.target.value })}
                    placeholder="Enter name"
                    className="w-full p-2 mb-4 border rounded"
                  />
                  <select
                    value={newOwner.type}
                    onChange={(e) => setNewOwner({ ...newOwner, type: e.target.value as any })}
                    className="w-full p-2 mb-4 border rounded"
                  >
                    <option value="beneficial_owner">Beneficial owner</option>
                    <option value="controlling_person">Controlling person</option>
                    <option value="both">Beneficial owner & Controlling person</option>
                  </select>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddOwner}
                      className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddForm(true)}
                  className="flex items-center text-gray-600 hover:text-gray-800"
                >
                  <Plus size={20} className="mr-2" />
                  Add an individual
                </button>
              )}
            </div>

            <div className="mb-8">
              <h3 className="font-medium text-gray-900 mb-2">
                Do any of the business owners hold their shares on behalf of a third party?
              </h3>
              <p className="text-gray-600 mb-4">Example of a third party: a nominee shareholder capacity.</p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setThirdPartyShares('yes')}
                  className={`flex-1 py-3 px-6 rounded-lg border ${
                    thirdPartyShares === 'yes'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => setThirdPartyShares('no')}
                  className={`flex-1 py-3 px-6 rounded-lg border ${
                    thirdPartyShares === 'no'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  No
                </button>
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
              onClick={() => setShowSelection(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                owners.length > 0 && thirdPartyShares !== null
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={owners.length === 0 || thirdPartyShares === null}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessOwner;