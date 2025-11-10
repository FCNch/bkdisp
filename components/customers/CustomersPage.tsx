
import React, { useEffect, useState, useMemo } from 'react';
import { getCustomers } from '../../services/mockApi';
import { Customer, CustomerStatus } from '../../types';

const CustomersPage: React.FC = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    
    const CustomerStatusBadge: React.FC<{ status: CustomerStatus }> = ({ status }) => {
        const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
        const statusClasses = {
            [CustomerStatus.Active]: "bg-green-500/20 text-green-400",
            [CustomerStatus.Suspended]: "bg-yellow-500/20 text-yellow-400",
            [CustomerStatus.Inactive]: "bg-red-500/20 text-red-400",
        };
        return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
    }

    useEffect(() => {
        getCustomers()
            .then(data => {
                setCustomers(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch customers", err);
                setLoading(false);
            });
    }, []);

    const filteredCustomers = useMemo(() => {
        return customers.filter(c => 
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.id.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [customers, searchTerm]);

    if (loading) {
        return <div className="text-center text-text-secondary">Loading customers...</div>;
    }

    return (
        <div className="bg-secondary p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-semibold text-text-primary">Customer Management</h2>
                 <input
                    type="text"
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-primary border border-slate-600 rounded-md py-2 px-4 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
                 />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-700 text-sm text-text-secondary">
                            <th className="p-3">Customer ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Plan</th>
                            <th className="p-3">Join Date</th>
                            <th className="p-3 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCustomers.map(customer => (
                            <tr key={customer.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                <td className="p-3 font-mono text-sm">{customer.id}</td>
                                <td className="p-3 font-medium text-text-primary">{customer.name}</td>
                                <td className="p-3">{customer.email}</td>
                                <td className="p-3">{customer.plan}</td>
                                <td className="p-3">{customer.joinDate}</td>
                                <td className="p-3 text-center">
                                    <CustomerStatusBadge status={customer.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CustomersPage;
