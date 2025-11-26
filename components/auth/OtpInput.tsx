import React, { useState, useRef, useEffect } from 'react';
import { Pencil } from '../common/Icons';

interface OtpInputProps {
  mobileNumber: string;
  onSuccess: () => void;
  onChangeNumber: () => void;
}

const OTP_LENGTH = 6;
const RESEND_TIMER = 30;

const OtpInput: React.FC<OtpInputProps> = ({ mobileNumber, onSuccess, onChangeNumber }) => {
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendCooldown, setResendCooldown] = useState(RESEND_TIMER);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (isNaN(Number(value))) return; // Only allow numbers
    
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(digit => digit !== '')) {
      handleVerify(newOtp.join(''));
    }

    if (error) setError('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (finalOtp: string) => {
    if (finalOtp.length !== OTP_LENGTH) {
      setError(`Please enter a ${OTP_LENGTH}-digit OTP.`);
      return;
    }
    setIsLoading(true);
    setError('');

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      // Let's assume any OTP is valid for this demo
      onSuccess();
    }, 1500);
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(RESEND_TIMER);
    setOtp(new Array(OTP_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
    // Simulate resending OTP
  };

  return (
    <div className="bg-gray-800/50 rounded-xl shadow-2xl p-8 flex flex-col gap-6 text-center">
      <div>
        <h2 className="text-2xl font-bold text-white">Enter Verification Code</h2>
        <p className="text-gray-400 mt-2">
          We've sent an OTP to +91 {mobileNumber}
        </p>
         <button onClick={onChangeNumber} className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold flex items-center justify-center gap-1 mx-auto mt-1">
            <Pencil className="w-3 h-3"/> Change Number
        </button>
      </div>

      <div className="flex justify-center gap-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            // FIX: The ref callback was implicitly returning a value, which is not allowed for ref callbacks. Changed to a block body to ensure it returns undefined.
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="w-12 h-14 bg-gray-900 border border-gray-700 rounded-lg text-center text-2xl font-bold text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-colors"
            disabled={isLoading}
          />
        ))}
      </div>
      
      {isLoading && (
         <div className="flex justify-center items-center gap-2 text-gray-300">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Verifying...</span>
         </div>
      )}

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="text-sm text-gray-400">
        Didn't receive the code?{' '}
        <button
          onClick={handleResend}
          disabled={resendCooldown > 0}
          className="font-semibold text-emerald-400 hover:text-emerald-300 disabled:text-gray-500 disabled:cursor-not-allowed"
        >
          Resend {resendCooldown > 0 ? `in ${resendCooldown}s` : ''}
        </button>
      </div>
    </div>
  );
};

export default OtpInput;