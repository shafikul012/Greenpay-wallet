import React from 'react';
import type { CategorizedTransaction } from '../types';
import TransactionList from '../components/TransactionList';
import { Send, Receive } from '../components/common/Icons';

interface HomePageProps {
  balance: number;
  transactions: CategorizedTransaction[];
  onTransactionSelect: (transaction: CategorizedTransaction) => void;
}

const HomePage: React.FC<HomePageProps> = ({ balance, transactions, onTransactionSelect }) => {
  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      {/* Balance Card */}
      <div className="bg-gray-800 rounded-2xl p-6 text-center shadow-lg">
        <p className="text-sm font-medium text-gray-400 mb-2">Current Balance</p>
        <p className="text-4xl font-bold text-white tracking-tight">
          ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-2 bg-emerald-500 text-white font-bold py-4 px-4 rounded-xl hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105">
          <Send className="w-5 h-5" />
          <span>Send</span>
        </button>
        <button className="flex items-center justify-center gap-2 bg-gray-700 text-white font-bold py-4 px-4 rounded-xl hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
          <Receive className="w-5 h-5" />
          <span>Receive</span>
        </button>
      </div>
      
      {/* Recent Transactions */}
      <div className="bg-gray-800/50 rounded-xl p-6">
        <TransactionList transactions={transactions} title="Recent Activity" onTransactionClick={onTransactionSelect} />
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if needed.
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


export default HomePage;