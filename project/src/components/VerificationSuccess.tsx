import React from 'react';
import { Building2, CheckCircle } from 'lucide-react';

const VerificationSuccess: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen p-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center mb-8">
            <Building2 size={32} className="text-[#1a365d] mr-2" />
            <span className="text-2xl font-bold text-[#1a365d]">paystand</span>
          </div>

          <div className="bg-green-50 border border-green-100 rounded-xl p-8 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Submitted!</h1>
            </div>
            <p className="text-lg text-gray-700">
              Your account verification has been submitted.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">What happens next?</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">1. Review process</h3>
                <p className="text-gray-600">
                  Our team will review your submitted information and documents within 24-48 hours.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">2. Additional information</h3>
                <p className="text-gray-600">
                  If we need any additional information, we'll contact you via email at{' '}
                  <span className="font-medium">john.smith@gmail.com</span>
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">3. Verification complete</h3>
                <p className="text-gray-600">
                  Once verified, you'll receive a confirmation email with next steps to start using your account.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-gray-600">
                Need help? Contact our support team at{' '}
                <a href="mailto:support@paystand.com" className="text-blue-600 hover:text-blue-700">
                  support@paystand.com
                </a>
              </p>
            </div>
          </div>

          <div className="mt-6">
            <button 
              onClick={() => window.location.href = '/'}
              className="w-full px-8 py-4 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Return to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificationSuccess;