import React from 'react';
import type { CategorizedTransaction } from '../types';
import SpendingChart from './SpendingChart';
import TransactionList from './TransactionList';

interface ResultsDashboardProps {
  data: CategorizedTransaction[];
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6 h-full animate-fade-in">
        <h2 className="text-3xl font-bold text-white tracking-tight">Spending Analysis</h2>
        <div>
            <SpendingChart data={data} />
        </div>
        <div className="flex-grow overflow-hidden">
            {/* FIX: Add missing 'title' prop to TransactionList component. */}
            <TransactionList transactions={data} title="Transaction Details" />
        </div>
    </div>
  );
};

export default ResultsDashboard;

// Add fade-in animation to tailwind config or a style tag if needed. For now, using inline style for simplicity in this format.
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
