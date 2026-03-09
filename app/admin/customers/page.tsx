"use client";

import { motion } from 'framer-motion';

const customers = [
    { id: 1, name: 'Alex Martinez', email: 'alex@example.com', orders: 5, totalSpent: '$1,420', lastOrder: 'Mar 8, 2026' },
    { id: 2, name: 'Sarah Kim', email: 'sarah@example.com', orders: 3, totalSpent: '$720', lastOrder: 'Mar 7, 2026' },
    { id: 3, name: 'Chris Park', email: 'chris@example.com', orders: 2, totalSpent: '$430', lastOrder: 'Mar 7, 2026' },
    { id: 4, name: 'Jordan Lee', email: 'jordan@example.com', orders: 1, totalSpent: '$280', lastOrder: 'Mar 6, 2026' },
    { id: 5, name: 'Morgan Roberts', email: 'morgan@example.com', orders: 4, totalSpent: '$890', lastOrder: 'Mar 5, 2026' },
];

export default function AdminCustomersPage() {
    return (
        <div className="pt-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Customers</h1>
            <p className="text-text/60 text-sm mb-8">View and manage your customer base.</p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface border border-border rounded-xl overflow-hidden"
            >
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-border bg-background/50">
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Customer</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Orders</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Total Spent</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Last Order</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {customers.map((customer, i) => (
                            <motion.tr
                                key={customer.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="hover:bg-background/30 transition-colors"
                            >
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                                            {customer.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">{customer.name}</p>
                                            <p className="text-xs text-text/40">{customer.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 text-sm text-text/70">{customer.orders}</td>
                                <td className="p-4 text-sm font-medium">{customer.totalSpent}</td>
                                <td className="p-4 text-sm text-text/50">{customer.lastOrder}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </div>
    );
}
