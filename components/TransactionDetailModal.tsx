import React from 'react';
import type { CategorizedTransaction } from '../types';
import { TransactionCategory } from '../types';
import { Close, ShoppingBag, Utensils, Car, Bill, Film, Heart, Plane, Shuffle, QuestionMark, PlusCircle } from './common/Icons';

interface TransactionDetailModalProps {
  transaction: CategorizedTransaction | null;
  onClose: () => void;
}

const CATEGORY_ICONS: { [key in TransactionCategory]: React.ReactNode } = {
  [TransactionCategory.FOOD_AND_DRINK]: <Utensils className="w-6 h-6" />,
  [TransactionCategory.SHOPPING]: <ShoppingBag className="w-6 h-6" />,
  [TransactionCategory.TRANSPORT]: <Car className="w-6 h-6" />,
  [TransactionCategory.BILLS_AND_UTILITIES]: <Bill className="w-6 h-6" />,
  [TransactionCategory.ENTERTAINMENT]: <Film className="w-6 h-6" />,
  [TransactionCategory.HEALTH]: <Heart className="w-6 h-6" />,
  [TransactionCategory.TRAVEL]: <Plane className="w-6 h-6" />,
  [TransactionCategory.INCOME]: <PlusCircle className="w-6 h-6" />,
  [TransactionCategory.TRANSFERS]: <Shuffle className="w-6 h-6" />,
  [TransactionCategory.OTHER]: <QuestionMark className="w-6 h-6" />,
};

const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({ transaction, onClose }) => {
  if (!transaction) {
    return null;
  }

  const isDebit = transaction.type === 'debit';
  const amountColor = isDebit ? 'text-red-400' : 'text-green-400';
  const categoryIcon = CATEGORY_ICONS[transaction.category] || CATEGORY_ICONS.Other;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in-fast"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-sm p-6 flex flex-col gap-4 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b border-gray-700 pb-4">
          <h2 className="text-xl font-bold text-white">Transaction Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close">
            <Close className="w-6 h-6" />
          </button>
        </div>

        <div className="text-center py-4">
            <p className={`text-5xl font-bold ${amountColor} tracking-tight`}>
                {isDebit ? '-' : '+'}₹{transaction.amount.toLocaleString('en-IN')}
            </p>
            <p className="text-lg font-semibold text-gray-200 mt-2">{transaction.description}</p>
        </div>
        
        <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center bg-gray-900/50 p-3 rounded-lg">
                <span className="font-medium text-gray-400">Date</span>
                {/* FIX: The 'day' property in toLocaleDateString options does not accept 'long'. Changed to 'numeric'. */}
                <span className="font-semibold text-white">{new Date(transaction.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric'})}</span>
            </div>
            <div className="flex justify-between items-center bg-gray-900/50 p-3 rounded-lg">
                <span className="font-medium text-gray-400">Category</span>
                <span className="font-semibold text-white flex items-center gap-2">
                    {categoryIcon}
                    {transaction.category}
                </span>
            </div>
            <div className="flex justify-between items-center bg-gray-900/50 p-3 rounded-lg">
                <span className="font-medium text-gray-400">Type</span>
                <span className={`font-semibold capitalize px-2 py-1 rounded-full text-xs ${isDebit ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                    {transaction.type}
                </span>
            </div>
        </div>

      </div>
    </div>
  );
};

// Add animations for the modal
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInFast {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fade-in-fast {
  animation: fadeInFast 0.2s ease-out forwards;
}

@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-scale-in {
  animation: scaleIn 0.2s ease-out forwards;
}
`;
document.head.appendChild(style);

export default TransactionDetailModal;
