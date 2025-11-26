import React, { useState } from 'react';
import { Wallet } from '../components/common/Icons';
import MobileInput from '../components/auth/MobileInput';
import OtpInput from '../components/auth/OtpInput';

interface AuthPageProps {
  onLoginSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobileNumber, setMobileNumber] = useState('');

  const handleMobileSubmit = (number: string) => {
    setMobileNumber(number);
    setStep('otp');
  };

  const handleOtpSuccess = () => {
    // In a real app, you'd verify the OTP against a server.
    // Here we just proceed to log the user in.
    onLoginSuccess();
  };
  
  const handleChangeNumber = () => {
      setStep('mobile');
      setMobileNumber('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center justify-center p-4">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-emerald-500/20 p-3 rounded-lg">
          <Wallet className="w-8 h-8 text-emerald-400" />
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          GreenPay
        </h1>
      </div>

      <div className="w-full max-w-sm animate-fade-in">
        {step === 'mobile' ? (
          <MobileInput onSubmit={handleMobileSubmit} />
        ) : (
          <OtpInput
            mobileNumber={mobileNumber}
            onSuccess={handleOtpSuccess}
            onChangeNumber={handleChangeNumber}
          />
        )}
      </div>
    </div>
  );
};


// Add fade-in animation
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out forwards;
}
`;
document.head.appendChild(style);

export default AuthPage;