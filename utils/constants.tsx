
import React from 'react';
import { Page } from '../types';
import DashboardPage from '../components/dashboard/DashboardPage';
import CustomersPage from '../components/customers/CustomersPage';
import BillingPage from '../components/billing/BillingPage';
import HRPage from '../components/hr/HRPage';
import SettingsPage from '../components/settings/SettingsPage';


interface NavItem {
  name: Page;
  icon: React.ReactNode;
  component: React.FC;
}

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-6 h-6">{children}</div>
);

export const NAV_ITEMS: NavItem[] = [
  {
    name: 'Dashboard',
    component: DashboardPage,
    icon: (
      <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      </IconWrapper>
    ),
  },
  {
    name: 'Customers',
    component: CustomersPage,
    icon: (
       <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.003c0 1.113.285 2.16.786 3.07M15 19.128c.331.18.68.324 1.05.438M8.25 12.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM18.75 12a4.5 4.5 0 01-9 0 4.5 4.5 0 019 0z" />
        </svg>
      </IconWrapper>
    ),
  },
  {
    name: 'Billing',
    component: BillingPage,
    icon: (
       <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 21z" />
        </svg>
      </IconWrapper>
    ),
  },
  {
    name: 'HR',
    component: HRPage,
    icon: (
       <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75c0-.231-.035-.454-.1-.664M6.75 7.5h1.5v-1.5h-1.5v1.5z" />
        </svg>
      </IconWrapper>
    ),
  },
  {
    name: 'Settings',
    component: SettingsPage,
    icon: (
       <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-1.11.55-.1 1.07-.1 1.608 0l.09.006a1.733 1.733 0 011.11 1.11c.09.542.09 1.07 0 1.608l-.006.09a1.733 1.733 0 01-1.11 1.11c-.542.09-1.07.09-1.608 0l-.09-.006a1.733 1.733 0 01-1.11-1.11c-.09-.542-.09-1.07 0-1.608zM12 4.5a7.5 7.5 0 100 15 7.5 7.5 0 000-15zm0 1.906a5.594 5.594 0 110 11.188 5.594 5.594 0 010-11.188z" />
        </svg>
      </IconWrapper>
    ),
  },
];
