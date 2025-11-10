
import React, { useState } from 'react';
import Sidebar from './components/shared/Sidebar';
import Header from './components/shared/Header';
import { Page } from './types';
import { NAV_ITEMS } from './utils/constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');

  const currentPageConfig = NAV_ITEMS.find(item => item.name === currentPage) || NAV_ITEMS[0];
  const CurrentPageComponent = currentPageConfig.component;

  return (
    <div className="flex h-screen bg-primary font-sans">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={currentPageConfig.name} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-primary p-6 lg:p-8">
          <CurrentPageComponent />
        </main>
      </div>
    </div>
  );
};

export default App;
