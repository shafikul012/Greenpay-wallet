import React from 'react';
import type { CategorizedTransaction } from '../types';
import TransactionList from '../components/TransactionList';

interface HistoryPageProps {
  transactions: CategorizedTransaction[];
  onTransactionSelect: (transaction: CategorizedTransaction) => void;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ transactions, onTransactionSelect }) => {
  return (
    <div className="animate-fade-in">
      <div className="bg-gray-800/50 rounded-xl p-6">
        <TransactionList transactions={transactions} title="Transaction History" onTransactionClick={onTransactionSelect} />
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


export default HistoryPage;