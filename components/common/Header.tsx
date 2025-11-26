import React from 'react';
import { Wallet } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/20 p-2 rounded-lg">
              <Wallet className="w-6 h-6 text-emerald-400" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              GreenPay
            </h1>
          </div>
          <p className="hidden md:block text-sm text-gray-400">Your Digital Wallet</p>
        </div>
      </div>
    </header>
  );
};

export default Header;