import React from 'react';
import type { CategorizedTransaction } from '../types';
import { TransactionCategory } from '../types';
import { ArrowDown, ArrowUp, ShoppingBag, Utensils, Car, Bill, Film, Heart, Plane, Shuffle, QuestionMark, PlusCircle } from './common/Icons';

interface TransactionListProps {
  transactions: CategorizedTransaction[];
  title: string;
  onTransactionClick?: (transaction: CategorizedTransaction) => void;
}

const CATEGORY_STYLES: { [key in TransactionCategory]: { icon: React.ReactNode; color: string } } = {
  [TransactionCategory.FOOD_AND_DRINK]: { icon: <Utensils className="w-4 h-4" />, color: 'bg-purple-500/20 text-purple-300' },
  [TransactionCategory.SHOPPING]: { icon: <ShoppingBag className="w-4 h-4" />, color: 'bg-emerald-500/20 text-emerald-300' },
  [TransactionCategory.TRANSPORT]: { icon: <Car className="w-4 h-4" />, color: 'bg-yellow-500/20 text-yellow-300' },
  [TransactionCategory.BILLS_AND_UTILITIES]: { icon: <Bill className="w-4 h-4" />, color: 'bg-orange-500/20 text-orange-300' },
  [TransactionCategory.ENTERTAINMENT]: { icon: <Film className="w-4 h-4" />, color: 'bg-blue-500/20 text-blue-300' },
  [TransactionCategory.HEALTH]: { icon: <Heart className="w-4 h-4" />, color: 'bg-teal-500/20 text-teal-300' },
  [TransactionCategory.TRAVEL]: { icon: <Plane className="w-4 h-4" />, color: 'bg-amber-500/20 text-amber-300' },
  [TransactionCategory.INCOME]: { icon: <PlusCircle className="w-4 h-4" />, color: 'bg-green-500/20 text-green-300' },
  [TransactionCategory.TRANSFERS]: { icon: <Shuffle className="w-4 h-4" />, color: 'bg-cyan-500/20 text-cyan-300' },
  [TransactionCategory.OTHER]: { icon: <QuestionMark className="w-4 h-4" />, color: 'bg-gray-500/20 text-gray-300' },
};


const TransactionItem: React.FC<{ transaction: CategorizedTransaction; onTransactionClick?: (transaction: CategorizedTransaction) => void }> = ({ transaction, onTransactionClick }) => {
    const isDebit = transaction.type === 'debit';
    const categoryStyle = CATEGORY_STYLES[transaction.category] || CATEGORY_STYLES.Other;

    const content = (
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
            <div className={`p-2 rounded-full ${categoryStyle.color}`}>
                {categoryStyle.icon}
            </div>
            <div>
                <p className="font-semibold text-white text-left">{transaction.description}</p>
                <p className="text-sm text-gray-400 text-left">{transaction.date}</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <p className={`font-bold text-lg ${isDebit ? 'text-red-400' : 'text-green-400'}`}>
                {isDebit ? '-' : '+'}₹{transaction.amount.toFixed(2)}
            </p>
        </div>
      </div>
    );

    if (onTransactionClick) {
        return (
            <li>
                <button 
                    onClick={() => onTransactionClick(transaction)}
                    className="flex items-center justify-between py-4 w-full text-left rounded-lg hover:bg-gray-700/50 px-2 -mx-2 transition-colors duration-200"
                    aria-label={`View details for ${transaction.description}`}
                >
                    {content}
                </button>
            </li>
        )
    }

    return (
        <li className="flex items-center justify-between py-4 px-2">
            {content}
        </li>
    )
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, title, onTransactionClick }) => {
  return (
    <div className="h-full flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <div className="overflow-y-auto flex-grow">
          <ul className="divide-y divide-gray-800">
            {transactions.map((t, index) => (
                <TransactionItem key={index} transaction={t} onTransactionClick={onTransactionClick} />
            ))}
          </ul>
        </div>
    </div>
  );
};

export default TransactionList;