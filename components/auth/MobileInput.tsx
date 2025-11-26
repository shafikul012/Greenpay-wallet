import React, { useState } from 'react';

interface MobileInputProps {
  onSubmit: (mobile: string) => void;
}

const MobileInput: React.FC<MobileInputProps> = ({ onSubmit }) => {
  const [mobile, setMobile] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setIsLoading(true);
    // Simulate API call to send OTP
    setTimeout(() => {
      setIsLoading(false);
      onSubmit(mobile);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Allow only digits
    if (value.length <= 10) {
      setMobile(value);
    }
    if (error) {
      setError('');
    }
  };

  return (
    <div className="bg-gray-800/50 rounded-xl shadow-2xl p-8 flex flex-col gap-6 text-center">
      <div>
        <h2 className="text-2xl font-bold text-white">Login or Sign Up</h2>
        <p className="text-gray-400 mt-2">Enter your mobile number to continue.</p>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
          +91
        </div>
        <input
          type="tel"
          id="mobile-number"
          value={mobile}
          onChange={handleChange}
          className="w-full bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none text-gray-200 text-lg p-3 pl-12 transition-colors"
          placeholder="98765 43210"
          disabled={isLoading}
        />
      </div>

       {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        onClick={handleContinue}
        disabled={isLoading || mobile.length !== 10}
        className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-500 disabled:bg-emerald-800/50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out"
      >
        {isLoading ? (
            <svg className="animate-spin h-5 w-5 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        ) : 'Continue'}
      </button>
    </div>
  );
};

export default MobileInput;