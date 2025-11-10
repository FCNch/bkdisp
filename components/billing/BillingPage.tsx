
import React, { useEffect, useState, useMemo } from 'react';
import { getInvoices } from '../../services/mockApi';
import { Invoice, InvoiceStatus } from '../../types';

const BillingPage: React.FC = () => {
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'All'>('All');

    const InvoiceStatusBadge: React.FC<{ status: InvoiceStatus }> = ({ status }) => {
        const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
        const statusClasses = {
            [InvoiceStatus.Paid]: "bg-green-500/20 text-green-400",
            [InvoiceStatus.Pending]: "bg-blue-500/20 text-blue-400",
            [InvoiceStatus.Overdue]: "bg-red-500/20 text-red-400",
        };
        return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
    };

    useEffect(() => {
        getInvoices()
            .then(data => {
                setInvoices(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch invoices", err);
                setLoading(false);
            });
    }, []);

    const filteredInvoices = useMemo(() => {
        if (statusFilter === 'All') return invoices;
        return invoices.filter(invoice => invoice.status === statusFilter);
    }, [invoices, statusFilter]);

    if (loading) {
        return <div className="text-center text-text-secondary">Loading invoices...</div>;
    }

    const filterOptions: (InvoiceStatus | 'All')[] = ['All', ...Object.values(InvoiceStatus)];

    return (
        <div className="bg-secondary p-6 rounded-lg shadow-lg">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
                 <h2 className="text-xl font-semibold text-text-primary">Billing & Invoices</h2>
                 <div className="flex items-center space-x-2 bg-primary p-1 rounded-lg">
                    {filterOptions.map(option => (
                        <button key={option} onClick={() => setStatusFilter(option)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                                statusFilter === option ? 'bg-accent text-white' : 'text-text-secondary hover:bg-slate-700'
                            }`}
                        >
                            {option}
                        </button>
                    ))}
                 </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-700 text-sm text-text-secondary">
                            <th className="p-3">Invoice ID</th>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Issue Date</th>
                            <th className="p-3">Due Date</th>
                            <th className="p-3 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInvoices.map(invoice => (
                            <tr key={invoice.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                <td className="p-3 font-mono text-sm">{invoice.id}</td>
                                <td className="p-3 font-medium text-text-primary">{invoice.customerName}</td>
                                <td className="p-3">${invoice.amount.toFixed(2)}</td>
                                <td className="p-3">{invoice.issueDate}</td>
                                <td className="p-3">{invoice.dueDate}</td>
                                <td className="p-3 text-center">
                                    <InvoiceStatusBadge status={invoice.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BillingPage;
