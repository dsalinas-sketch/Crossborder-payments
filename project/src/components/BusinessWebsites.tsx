import React, { useState } from 'react';
import { Building2, Plus, Trash2 } from 'lucide-react';
import BusinessMonthlyVolume from './BusinessMonthlyVolume';

interface BusinessWebsitesProps {
  onBack: () => void;
}

const BusinessWebsites: React.FC<BusinessWebsitesProps> = ({ onBack }) => {
  const [websites, setWebsites] = useState<string[]>(['']);
  const [noWebsite, setNoWebsite] = useState(false);
  const [showMonthlyVolume, setShowMonthlyVolume] = useState(false);

  const handleWebsiteChange = (index: number, value: string) => {
    const newWebsites = [...websites];
    newWebsites[index] = value;
    setWebsites(newWebsites);
  };

  const addWebsite = () => {
    setWebsites([...websites, '']);
  };

  const removeWebsite = (index: number) => {
    const newWebsites = websites.filter((_, i) => i !== index);
    setWebsites(newWebsites);
  };

  const handleNoWebsiteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNoWebsite(e.target.checked);
    if (e.target.checked) {
      setWebsites([]);
    } else {
      setWebsites(['']);
    }
  };

  if (showMonthlyVolume) {
    return <BusinessMonthlyVolume onBack={() => setShowMonthlyVolume(false)} />;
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
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Add your websites</h2>
              <p className="text-gray-600 mb-4">
                You can provide your company websites, online stores on eCommerce marketplace
                platforms, app store download links, and social media profiles.
              </p>
              <p className="text-gray-600">
                Please add as many websites as you can, so that we can understand your business better
                and process your application faster.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-4 mb-6">
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg" alt="Amazon" className="h-8" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg" alt="eBay" className="h-8" />
                <img src="https://cdn.shopify.com/s/files/1/0533/2089/files/Shopify_logo.svg" alt="Shopify" className="h-8" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Facebook_logo_%28square%29.png" alt="Facebook" className="h-8" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" className="h-8" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn" className="h-8" />
              </div>

              <div className="space-y-4">
                {!noWebsite && websites.map((website, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => handleWebsiteChange(index, e.target.value)}
                      placeholder="https://test.com"
                      className="flex-1 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {index > 0 && (
                      <button
                        onClick={() => removeWebsite(index)}
                        className="p-4 text-gray-400 hover:text-gray-600"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                ))}

                {!noWebsite && (
                  <button
                    onClick={addWebsite}
                    className="flex items-center text-blue-600 hover:text-blue-700"
                  >
                    <Plus size={20} className="mr-2" />
                    Add website
                  </button>
                )}
              </div>

              <div className="mt-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={noWebsite}
                    onChange={handleNoWebsiteChange}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">I don't have a website yet.</span>
                </label>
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
              onClick={() => setShowMonthlyVolume(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                (websites.some(w => w.trim()) || noWebsite)
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!websites.some(w => w.trim()) && !noWebsite}
            >
              Save & Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessWebsites;