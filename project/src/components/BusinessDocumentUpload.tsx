import React, { useState } from 'react';
import { Building2, Upload, Info, X } from 'lucide-react';
import BusinessIndustrySelection from './BusinessIndustrySelection';

interface BusinessDocumentUploadProps {
  onBack: () => void;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
}

const BusinessDocumentUpload: React.FC<BusinessDocumentUploadProps> = ({ onBack }) => {
  const [articlesFile, setArticlesFile] = useState<UploadedFile | null>(null);
  const [einFile, setEinFile] = useState<UploadedFile | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showIndustrySelection, setShowIndustrySelection] = useState(false);

  if (showIndustrySelection) {
    return <BusinessIndustrySelection onBack={() => setShowIndustrySelection(false)} />;
  }

  const handleFileUpload = (type: 'articles' | 'ein', file: File) => {
    const uploadedFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size
    };

    if (type === 'articles') {
      setArticlesFile(uploadedFile);
    } else {
      setEinFile(uploadedFile);
    }
  };

  const handleRemoveFile = (type: 'articles' | 'ein') => {
    if (type === 'articles') {
      setArticlesFile(null);
    } else {
      setEinFile(null);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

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
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Business document</h2>
              <p className="text-gray-600">
                Please provide the required business documents below.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Articles of incorporation</h3>
                <p className="text-gray-600 mb-4">
                  The articles of incorporation—or a certificate of incorporation—is the formation
                  document filed with the Secretary of State office in the state where your business is
                  incorporated. Supported files: PDF, JPG, JPEG, PNG and max 20MB size.
                </p>

                {!articlesFile ? (
                  <div className="relative">
                    <input
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload('articles', file);
                      }}
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <button className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                      <Upload size={20} className="mr-2" />
                      Upload file
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <Upload size={20} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{articlesFile.name}</p>
                        <p className="text-sm text-gray-500">{formatFileSize(articlesFile.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFile('articles')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={20} />
                    </button>
                  </div>
                )}
                <p className="text-red-500 text-sm mt-2">Required</p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">EIN letter</h3>
                <p className="text-gray-600 mb-4">
                  Please upload your EIN letter below. EIN letter is the official confirmation letter issued by
                  the IRS (Internal Revenue Service) when a business successfully registers for an Employer
                  Identification Number (EIN). Supported files: PDF, JPG, JPEG, PNG and max 20MB size.
                </p>

                {!einFile ? (
                  <div className="relative">
                    <input
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload('ein', file);
                      }}
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <button className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                      <Upload size={20} className="mr-2" />
                      Upload file
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <Upload size={20} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{einFile.name}</p>
                        <p className="text-sm text-gray-500">{formatFileSize(einFile.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFile('ein')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={20} />
                    </button>
                  </div>
                )}
                <p className="text-red-500 text-sm mt-2">Required</p>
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
              onClick={() => setShowConfirmation(true)}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                articlesFile && einFile
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!articlesFile || !einFile}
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
              Confirm document submission
            </h2>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-8">
              <div className="flex items-start">
                <Info size={20} className="text-blue-500 mt-1 mr-3" />
                <p className="text-gray-700">
                  Please confirm that you have uploaded the correct documents. You will not be able to
                  modify these documents after submission.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-600 text-sm">Articles of incorporation</h3>
                <p className="font-medium">{articlesFile?.name}</p>
                <p className="text-sm text-gray-500">{articlesFile && formatFileSize(articlesFile.size)}</p>
              </div>

              <div>
                <h3 className="text-gray-600 text-sm">EIN letter</h3>
                <p className="font-medium">{einFile?.name}</p>
                <p className="text-sm text-gray-500">{einFile && formatFileSize(einFile.size)}</p>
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
                onClick={() => {
                  setShowConfirmation(false);
                  setShowIndustrySelection(true);
                }}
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

export default BusinessDocumentUpload;