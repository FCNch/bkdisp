
import { Customer, Plan, CustomerStatus, Invoice, InvoiceStatus, Task, TaskStatus, Staff } from '../types';

// Mock Data Generation
const MOCK_CUSTOMERS: Customer[] = Array.from({ length: 50 }, (_, i) => {
  const plans = Object.values(Plan);
  const statuses = Object.values(CustomerStatus);
  return {
    id: `CUST-${1001 + i}`,
    name: `Customer ${i + 1}`,
    email: `customer${i + 1}@example.com`,
    plan: plans[i % plans.length],
    joinDate: new Date(Date.now() - Math.random() * 3e10).toISOString().split('T')[0],
    status: statuses[i % statuses.length],
    address: `${123 + i} Main St, Anytown, USA`,
    mikrotikId: `user${1001 + i}`,
  };
});

const MOCK_INVOICES: Invoice[] = MOCK_CUSTOMERS.flatMap((customer, i) => {
    const statuses = Object.values(InvoiceStatus);
    const amount = customer.plan === Plan.Basic ? 30 : customer.plan === Plan.Premium ? 60 : 100;
    return Array.from({ length: 3 }, (_, j) => ({
        id: `INV-${1001 + i * 3 + j}`,
        customerId: customer.id,
        customerName: customer.name,
        amount: amount + (Math.random() * 10 - 5), // Slight variation
        issueDate: new Date(Date.now() - (j * 30 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
        dueDate: new Date(Date.now() - (j * 30 * 24 * 60 * 60 * 1000) + (15 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
        status: statuses[(i + j) % statuses.length],
    }));
});

const MOCK_STAFF: Staff[] = [
    { id: 'S-1', name: 'Alice', avatarUrl: 'https://picsum.photos/id/1005/100/100' },
    { id: 'S-2', name: 'Bob', avatarUrl: 'https://picsum.photos/id/1006/100/100' },
    { id: 'S-3', name: 'Charlie', avatarUrl: 'https://picsum.photos/id/1009/100/100' },
];

const MOCK_TASKS: Task[] = [
    { id: 'T-1', title: 'Deploy new fiber node in Sector A', description: 'Requires coordination with city planning.', status: TaskStatus.InProgress, assignee: MOCK_STAFF[0] },
    { id: 'T-2', title: 'Resolve billing discrepancy for CUST-1012', description: 'Customer claims overcharge.', status: TaskStatus.ToDo, assignee: MOCK_STAFF[1] },
    { id: 'T-3', title: 'Perform routine maintenance on core router', description: 'Scheduled for Saturday at 2 AM.', status: TaskStatus.ToDo, assignee: MOCK_STAFF[0] },
    { id: 'T-4', title: 'Update customer portal software', description: 'Patch security vulnerability.', status: TaskStatus.Done, assignee: MOCK_STAFF[2] },
    { id: 'T-5', title: 'Onboard 5 new customers', description: 'Installations scheduled for next week.', status: TaskStatus.InProgress, assignee: MOCK_STAFF[2] },
];

// API Simulation
const apiCall = <T,>(data: T, delay: number = 500): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(data), delay));
};

export const getDashboardStats = () => apiCall({
  activeCustomers: MOCK_CUSTOMERS.filter(c => c.status === CustomerStatus.Active).length,
  totalRevenue: MOCK_INVOICES.filter(i => i.status === InvoiceStatus.Paid).reduce((sum, i) => sum + i.amount, 0),
  openTickets: 12,
  networkUptime: 99.98,
});

export const getTrafficData = () => {
    const data = Array.from({length: 30}, (_, i) => ({
        name: `Day ${i+1}`,
        download: 4000 + Math.random() * 1500,
        upload: 1500 + Math.random() * 500
    }));
    return apiCall(data);
}

export const getPlanDistribution = () => {
    const distribution = MOCK_CUSTOMERS.reduce((acc, customer) => {
        const planName = customer.plan.split(' ')[0];
        acc[planName] = (acc[planName] || 0) + 1;
        return acc;
    }, {} as {[key: string]: number});

    const data = Object.entries(distribution).map(([name, value]) => ({name, value}));
    return apiCall(data);
}

export const getCustomers = () => apiCall(MOCK_CUSTOMERS);

export const getInvoices = () => apiCall(MOCK_INVOICES);

export const getTasks = () => apiCall(MOCK_TASKS);
