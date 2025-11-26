import React, { useState, useMemo } from 'react';
import type { CategorizedTransaction } from './types';
import { TransactionCategory } from './types';
import Header from './components/common/Header';
import BottomNav from './components/layout/BottomNav';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';
import InsightsPage from './pages/InsightsPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';
import TransactionDetailModal from './components/TransactionDetailModal';
import TransactionInput from './components/TransactionInput';
import { categorizeTransactions } from './services/geminiService';

// Sample data to simulate a user's transaction history
const sampleTransactions: CategorizedTransaction[] = [
  { date: '2023-10-27', description: 'Salary Deposit', amount: 50000, type: 'credit', category: TransactionCategory.INCOME },
  { date: '2023-10-27', description: 'Starbucks Coffee', amount: 450, type: 'debit', category: TransactionCategory.FOOD_AND_DRINK },
  { date: '2023-10-26', description: 'Amazon Purchase', amount: 2499, type: 'debit', category: TransactionCategory.SHOPPING },
  { date: '2023-10-26', description: 'Uber Ride', amount: 280, type: 'debit', category: TransactionCategory.TRANSPORT },
  { date: '2023-10-25', description: 'Received from Jane', amount: 1000, type: 'credit', category: TransactionCategory.TRANSFERS },
  { date: '2023-10-24', description: 'Netflix Subscription', amount: 499, type: 'debit', category: TransactionCategory.BILLS_AND_UTILITIES },
  { date: '2023-10-23', description: 'Movie Tickets', amount: 750, type: 'debit', category: TransactionCategory.ENTERTAINMENT },
  { date: '2023-10-22', description: 'Electricity Bill', amount: 1250, type: 'debit', category: TransactionCategory.BILLS_AND_UTILITIES },
];

type Page = 'home' | 'history' | 'insights' | 'profile' | 'add';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState<Page>('home');
  const [transactions, setTransactions] = useState<CategorizedTransaction[]>(sampleTransactions);
  const [selectedTransaction, setSelectedTransaction] = useState<CategorizedTransaction | null>(null);

  // Transaction Input State
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const balance = useMemo(() => {
    return transactions.reduce((acc, t) => {
      return t.type === 'credit' ? acc + t.amount : acc - t.amount;
    }, 0);
  }, [transactions]);
  
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActivePage('home'); // Reset to home page on logout
  };

  const handleTransactionSelect = (transaction: CategorizedTransaction) => {
    setSelectedTransaction(transaction);
  };

  const handleCloseModal = () => {
    setSelectedTransaction(null);
  };

  const handleAnalyzeTransactions = async () => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    try {
      const newTransactions = await categorizeTransactions(inputText);
      setTransactions(prev => [...newTransactions, ...prev]);
      setInputText('');
      setActivePage('history');
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze transactions. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage balance={balance} transactions={transactions.slice(0, 4)} onTransactionSelect={handleTransactionSelect} />;
      case 'history':
        return <HistoryPage transactions={transactions} onTransactionSelect={handleTransactionSelect} />;
      case 'insights':
        return <InsightsPage transactions={transactions} />;
      case 'profile':
        return <ProfilePage onLogout={handleLogout} />;
      case 'add':
        return (
          <TransactionInput
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onAnalyze={handleAnalyzeTransactions}
            onSampleData={setInputText}
            isLoading={isAnalyzing}
          />
        );
      default:
        return <HomePage balance={balance} transactions={transactions.slice(0, 4)} onTransactionSelect={handleTransactionSelect} />;
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 mb-20 animate-fade-in">
        {renderPage()}
      </main>
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
      <TransactionDetailModal transaction={selectedTransaction} onClose={handleCloseModal} />
    </div>
  );
};

// Global animation style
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

export default App;