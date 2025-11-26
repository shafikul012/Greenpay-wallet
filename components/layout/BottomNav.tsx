import React from 'react';
import { Home, History, User, Lightbulb, PlusCircle } from '../common/Icons';

type Page = 'home' | 'history' | 'insights' | 'profile' | 'add';

interface BottomNavProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-emerald-400';
  const inactiveClasses = 'text-gray-400 hover:text-white';

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 w-full transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
      aria-label={label}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activePage, setActivePage }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-800/80 backdrop-blur-sm border-t border-gray-700/50 z-20">
      <div className="container mx-auto px-4 h-20 flex justify-around items-center">
        <NavItem
          label="Home"
          icon={<Home className="w-6 h-6" />}
          isActive={activePage === 'home'}
          onClick={() => setActivePage('home')}
        />
        <NavItem
          label="History"
          icon={<History className="w-6 h-6" />}
          isActive={activePage === 'history'}
          onClick={() => setActivePage('history')}
        />
        
        <div className="relative -top-5">
            <button
              onClick={() => setActivePage('add')}
              className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110 ${activePage === 'add' ? 'bg-emerald-500 text-white ring-4 ring-gray-900' : 'bg-emerald-600 text-white hover:bg-emerald-500 ring-4 ring-gray-900'}`}
              aria-label="Add Transaction"
            >
                <PlusCircle className="w-8 h-8" />
            </button>
        </div>

        <NavItem
          label="Insights"
          icon={<Lightbulb className="w-6 h-6" />}
          isActive={activePage === 'insights'}
          onClick={() => setActivePage('insights')}
        />
        <NavItem
          label="Profile"
          icon={<User className="w-6 h-6" />}
          isActive={activePage === 'profile'}
          onClick={() => setActivePage('profile')}
        />
      </div>
    </nav>
  );
};

export default BottomNav;