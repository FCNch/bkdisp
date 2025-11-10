
import React from 'react';
import { Page } from '../../types';
import { NAV_ITEMS } from '../../utils/constants';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="hidden md:flex flex-col w-64 bg-secondary p-4 space-y-2">
      <div className="flex items-center space-x-3 p-2 mb-6">
        <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-6 h-6">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0112 16.5c-2.998 0-5.74-1.1-7.843-2.918m15.686-5.834A8.959 8.959 0 0021 12c0 .778-.099 1.533-.284 2.253" />
            </svg>
        </div>
        <span className="text-xl font-bold text-text-primary">Aether ISP</span>
      </div>

      {NAV_ITEMS.map((item) => (
        <button
          key={item.name}
          onClick={() => setCurrentPage(item.name)}
          className={`flex items-center space-x-3 p-3 rounded-lg w-full text-left transition-colors duration-200 ${
            currentPage === item.name
              ? 'bg-accent text-white'
              : 'text-text-secondary hover:bg-slate-700 hover:text-text-primary'
          }`}
        >
          {item.icon}
          <span className="font-medium">{item.name}</span>
        </button>
      ))}
    </nav>
  );
};

export default Sidebar;
