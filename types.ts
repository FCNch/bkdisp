
export type Page = 'Dashboard' | 'Customers' | 'Billing' | 'HR' | 'Settings';

export enum Plan {
  Basic = 'Basic 50Mbps',
  Premium = 'Premium 200Mbps',
  Fiber = 'Fiber 1Gbps',
}

export enum CustomerStatus {
  Active = 'Active',
  Suspended = 'Suspended',
  Inactive = 'Inactive',
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  joinDate: string;
  status: CustomerStatus;
  address: string;
  mikrotikId: string;
}

export enum InvoiceStatus {
  Paid = 'Paid',
  Pending = 'Pending',
  Overdue = 'Overdue',
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
}

export enum TaskStatus {
  ToDo = 'To Do',
  InProgress = 'In Progress',
  Done = 'Done',
}

export interface Staff {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignee: Staff;
}
