import React, { useState } from 'react';
import type { CategorizedTransaction, FinancialInsights } from '../types';
import { getFinancialInsights } from '../services/geminiService';
import { Lightbulb, ErrorCircle, PiggyBank, ThumbsUp } from '../components/common/Icons';
import SpendingChart from '../components/SpendingChart';

interface InsightsPageProps {
  transactions: CategorizedTransaction[];
}

const InsightsPage: React.FC<InsightsPageProps> = ({ transactions }) => {
  const [insights, setInsights] = useState<FinancialInsights | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setInsights(null);
    try {
      // Simulate a small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      const result = await getFinancialInsights(transactions);
      setInsights(result);
    } catch (e) {
      setError("Sorry, I couldn't generate insights right now. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderInitialState = () => (
    <div className="text-center bg-gray-800/50 rounded-xl p-8 flex flex-col items-center gap-4">
        <div className="bg-emerald-500/20 p-4 rounded-full">
            <Lightbulb className="w-10 h-10 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">Unlock Your Financial Insights</h2>
        <p className="text-gray-400 max-w-md">
            Let our AI assistant, powered by Gemini, analyze your spending and provide personalized tips to help you save more and spend smarter.
        </p>
        <button
            onClick={handleGenerate}
            className="mt-4 bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-500 transition-all duration-300 transform hover:scale-105"
        >
            Generate My Insights
        </button>
    </div>
  );

  const renderLoadingState = () => (
    <div className="text-center bg-gray-800/50 rounded-xl p-8 flex flex-col items-center gap-4">
        <svg className="animate-spin h-10 w-10 text-emerald-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <h2 className="text-2xl font-bold text-white">Analyzing Your Spending...</h2>
        <p className="text-gray-400">Our AI is crunching the numbers to find smart ways for you to save.</p>
    </div>
  );

  const renderErrorState = () => (
     <div className="text-center bg-red-900/20 border border-red-500/30 rounded-xl p-8 flex flex-col items-center gap-4">
        <ErrorCircle className="w-10 h-10 text-red-400" />
        <h2 className="text-2xl font-bold text-white">Oops! Something Went Wrong</h2>
        <p className="text-red-300/80">{error}</p>
        <button
            onClick={handleGenerate}
            className="mt-4 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors"
        >
            Try Again
        </button>
    </div>
  );

  const renderInsights = () => (
    <div className="flex flex-col gap-6">
      {/* Chart Section */}
      <div className="bg-gray-800/50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Expense Breakdown</h3>
        <SpendingChart data={transactions} />
      </div>

      <div className="bg-gray-800/50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-3">Spending Summary</h3>
        <p className="text-gray-300 leading-relaxed">{insights?.summary}</p>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <PiggyBank className="w-6 h-6 text-yellow-400" />
          Savings Suggestions
        </h3>
        <ul className="space-y-3">
          {insights?.suggestions.map((tip, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-yellow-400 mt-1">&#8226;</span>
              <p className="text-gray-300">{tip}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <ThumbsUp className="w-6 h-6 text-green-400" />
            Good Habits
        </h3>
         <ul className="space-y-3">
          {insights?.positives.map((item, index) => (
             <li key={index} className="flex items-start gap-3">
              <span className="text-green-400 mt-1">&#8226;</span>
              <p className="text-gray-300">{item}</p>
            </li>
          ))}
        </ul>
      </div>
      <button
          onClick={handleGenerate}
          className="mt-2 w-full bg-gray-700 text-gray-200 font-semibold py-3 px-4 rounded-lg hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Re-analyzing...' : 'Regenerate Insights'}
        </button>
    </div>
  );


  return (
    <div className="animate-fade-in pb-20">
        {isLoading ? renderLoadingState() : 
         error ? renderErrorState() :
         insights ? renderInsights() :
         renderInitialState()
        }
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

export default InsightsPage;