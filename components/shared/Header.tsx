
import React from 'react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="flex-shrink-0 bg-secondary shadow-md">
      <div className="flex items-center justify-between h-16 px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-text-primary">{title}</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-400"></span>
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <img
              className="h-9 w-9 rounded-full"
              src="https://picsum.photos/id/1027/100/100"
              alt="User avatar"
            />
            <div className="hidden lg:block">
              <p className="text-sm font-medium text-text-primary">Admin User</p>
              <p className="text-xs text-text-secondary">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
