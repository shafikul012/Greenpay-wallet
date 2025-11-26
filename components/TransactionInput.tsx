
import React from 'react';

interface TransactionInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onAnalyze: () => void;
  onSampleData: (sample: string) => void;
  isLoading: boolean;
}

const sampleData = `
Oct 25, 2023, Zomato Order, -₹250.00
Oct 25, 2023, Uber ride to office, -₹180.50
Oct 24, 2023, Salary Credit, +₹50000.00
Oct 24, 2023, Netflix Subscription, -₹499.00
Oct 23, 2023, Myntra Shopping, -₹3499.00
Oct 22, 2023, Transfer from John, +₹2000.00
Oct 22, 2023, Electricity Bill Payment, -₹1200.00
`;

const TransactionInput: React.FC<TransactionInputProps> = ({ value, onChange, onAnalyze, onSampleData, isLoading }) => {
  return (
    <div className="bg-gray-800/50 rounded-xl shadow-2xl p-6 flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-white">Paste Your Transactions</h2>
      <p className="text-gray-400">
        Copy and paste your transaction history from a text file or bank statement below. The AI will do the rest.
      </p>
      <textarea
        value={value}
        onChange={onChange}
        placeholder="e.g., Oct 26, Starbucks Coffee, -$5.75"
        className="w-full h-64 p-4 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-200 resize-none transition-colors"
        disabled={isLoading}
      />
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onAnalyze}
          disabled={isLoading || !value.trim()}
          className="flex-grow w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-500 disabled:bg-indigo-800/50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Spending'}
        </button>
        <button
          onClick={() => onSampleData(sampleData.trim())}
          disabled={isLoading}
          className="w-full sm:w-auto bg-gray-700 text-gray-200 font-semibold py-3 px-4 rounded-lg hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed transition-colors"
        >
          Use Sample Data
        </button>
      </div>
    </div>
  );
};

export default TransactionInput;
