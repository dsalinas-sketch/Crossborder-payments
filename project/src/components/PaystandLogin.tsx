import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import PaystandDashboard from './PaystandDashboard';
import PaystandRegistration from './PaystandRegistration';

const PaystandLogin: React.FC = () => {
  const [formData, setFormData] = useState<{
    email: string;
    password: string;
  }>({
    email: '',
    password: '',
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleBack = () => {
    setIsLoggedIn(false);
    setShowRegistration(false);
  };

  if (showRegistration) {
    return <PaystandRegistration onBack={handleBack} />;
  }

  if (isLoggedIn) {
    return (
      <div className="fixed inset-0 bg-white z-50">
        <PaystandDashboard onBack={handleBack} fromPaymentMethod={true} />
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex flex-col items-center mb-8">
        <Building2 size={48} className="text-[#1a365d] mb-4" />
        <h3 className="text-2xl font-semibold text-[#1a365d]">Welcome to Paystand</h3>
        <p className="text-gray-600 mt-2">Sign in to your account to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-500">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-[#1a365d] text-white py-2 px-4 rounded-md hover:bg-[#152a4a] transition-colors"
        >
          Sign In
        </button>

        <div className="text-center mt-4">
          <span className="text-gray-600">Don't have an account?</span>{' '}
          <button
            type="button"
            onClick={() => setShowRegistration(true)}
            className="text-blue-600 hover:text-blue-500"
          >
            Register now
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaystandLogin;