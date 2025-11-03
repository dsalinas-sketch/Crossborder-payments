import React, { useState } from 'react';
import { Building2, Upload, Info, X } from 'lucide-react';
import BusinessOwnerIDVerification from './BusinessOwnerIDVerification';
import BusinessReview from './BusinessReview';

interface BusinessOwnerVerificationProps {
  onBack: () => void;
}

const BusinessOwnerVerification: React.FC<BusinessOwnerVerificationProps> = ({ onBack }) => {
  const [selectedDocument, setSelectedDocument] = useState<'passport' | 'drivers_license' | 'national_id' | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showIDVerification, setShowIDVerification] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const documentTypes = [
    { id: 'passport', name: 'Passport', description: 'Must be valid for at least 6 months' },
    { id: 'drivers_license', name: 'Driver\'s License', description: 'Must be current and valid' },
    { id: 'national_id', name: 'National ID', description: 'Government-issued identification card' }
  ];

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
  };

  const handleConfirm = () => {
    setShowConfirmation(true);
  };

  if (showReview) {
    return <BusinessReview onBack={() => setShowReview(false)} />;
  }

  if (showIDVerification) {
    return <BusinessOwnerIDVerification onBack={() => setShowIDVerification(false)} />;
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
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Verify your identity</h2>
            
            <div className="mb-8">
              <p className="text-gray-600">
                Please provide a valid government-issued photo ID to verify your identity. The document
                must be current and clearly show your full name, date of birth, and photo.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Select ID type</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {documentTypes.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => setSelectedDocument(doc.id as any)}
                      className={`p-4 border rounded-lg text-left transition-colors ${
                        selectedDocument === doc.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <h4 className="font-medium text-gray-900">{doc.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {selectedDocument && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Upload document</h3>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    {!uploadedFile ? (
                      <div className="text-center">
                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="mt-4">
                          <label className="relative cursor-pointer">
                            <input
                              type="file"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(file);
                              }}
                              accept="image/*,.pdf"
                            />
                            <span className="text-blue-600 hover:text-blue-500">
                              Click to upload
                            </span>
                            <span className="text-gray-600"> or drag and drop</span>
                          </label>
                          <p className="text-sm text-gray-500 mt-2">
                            PNG, JPG, or PDF up to 10MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Upload className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <p className="font-medium">{uploadedFile.name}</p>
                            <p className="text-sm text-gray-500">
                              {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setUploadedFile(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <div className="flex">
                  <Info className="h-5 w-5 text-blue-400 mt-0.5" />
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-blue-800">
                      Document requirements
                    </h4>
                    <ul className="mt-2 text-sm text-blue-700 list-disc list-inside">
                      <li>Must be valid and not expired</li>
                      <li>Full document must be visible</li>
                      <li>All text must be clearly readable</li>
                      <li>No black and white images</li>
                      <li>No edited or tampered documents</li>
                    </ul>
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
              onClick={handleConfirm}
              className={`px-8 py-4 rounded-lg font-medium transition-colors ${
                selectedDocument && uploadedFile
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!selectedDocument || !uploadedFile}
            >
              Confirm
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
                  Please confirm that you have uploaded the correct document. You will not be able to
                  modify this document after submission.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-600 text-sm">Document type</h3>
                <p className="font-medium">
                  {documentTypes.find(doc => doc.id === selectedDocument)?.name}
                </p>
              </div>

              <div>
                <h3 className="text-gray-600 text-sm">File name</h3>
                <p className="font-medium">{uploadedFile?.name}</p>
                <p className="text-sm text-gray-500">
                  {uploadedFile && (uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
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
                  setShowReview(true);
                }}
                className="flex-1 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessOwnerVerification;