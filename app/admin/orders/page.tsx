"use client";

import { motion } from 'framer-motion';

const orders = [
    { id: 'LMN-001', customer: 'Alex M.', email: 'alex@example.com', total: '$520.00', items: 2, status: 'Delivered', date: 'Mar 8, 2026' },
    { id: 'LMN-002', customer: 'Sarah K.', email: 'sarah@example.com', total: '$240.00', items: 1, status: 'Shipped', date: 'Mar 7, 2026' },
    { id: 'LMN-003', customer: 'Chris P.', email: 'chris@example.com', total: '$430.00', items: 2, status: 'Processing', date: 'Mar 7, 2026' },
    { id: 'LMN-004', customer: 'Jordan L.', email: 'jordan@example.com', total: '$280.00', items: 1, status: 'Pending', date: 'Mar 6, 2026' },
    { id: 'LMN-005', customer: 'Morgan R.', email: 'morgan@example.com', total: '$390.00', items: 2, status: 'Delivered', date: 'Mar 5, 2026' },
    { id: 'LMN-006', customer: 'Taylor S.', email: 'taylor@example.com', total: '$195.00', items: 1, status: 'Shipped', date: 'Mar 4, 2026' },
];

function StatusBadge({ status }: { status: string }) {
    const colors: Record<string, string> = {
        Delivered: 'bg-green-500/10 text-green-500 border-green-500/20',
        Shipped: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        Processing: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        Pending: 'bg-text/10 text-text/60 border-text/20',
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${colors[status] || colors.Pending}`}>
            {status}
        </span>
    );
}

export default function AdminOrdersPage() {
    return (
        <div className="pt-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Orders</h1>
            <p className="text-text/60 text-sm mb-8">Manage and track all orders.</p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface border border-border rounded-xl overflow-hidden"
            >
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-border bg-background/50">
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Order ID</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Customer</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Items</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Total</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Status</th>
                            <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.map((order, i) => (
                            <motion.tr
                                key={order.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="hover:bg-background/30 transition-colors"
                            >
                                <td className="p-4 text-sm font-medium">{order.id}</td>
                                <td className="p-4">
                                    <p className="text-sm font-medium">{order.customer}</p>
                                    <p className="text-xs text-text/40">{order.email}</p>
                                </td>
                                <td className="p-4 text-sm text-text/70">{order.items}</td>
                                <td className="p-4 text-sm font-medium">{order.total}</td>
                                <td className="p-4"><StatusBadge status={order.status} /></td>
                                <td className="p-4 text-sm text-text/50">{order.date}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </div>
    );
}
