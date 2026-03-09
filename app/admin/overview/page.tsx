"use client";

import { motion } from 'framer-motion';
import { DollarSign, Package, ShoppingCart, Users } from 'lucide-react';
import { products } from '@/data/products';
import Link from 'next/link';

const stats = [
    { label: 'Total Revenue', value: '$24,580', icon: DollarSign, trend: '+12.5%' },
    { label: 'Total Orders', value: '142', icon: ShoppingCart, trend: '+8.2%' },
    { label: 'Products', value: String(products.length), icon: Package, trend: '' },
    { label: 'Customers', value: '89', icon: Users, trend: '+15.3%' },
];

const recentOrders = [
    { id: 'LMN-001', customer: 'Alex M.', total: '$520.00', status: 'Delivered', date: 'Mar 8, 2026' },
    { id: 'LMN-002', customer: 'Sarah K.', total: '$240.00', status: 'Shipped', date: 'Mar 7, 2026' },
    { id: 'LMN-003', customer: 'Chris P.', total: '$430.00', status: 'Processing', date: 'Mar 7, 2026' },
    { id: 'LMN-004', customer: 'Jordan L.', total: '$280.00', status: 'Pending', date: 'Mar 6, 2026' },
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

export default function AdminOverviewPage() {
    return (
        <div className="pt-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
                <p className="text-text/60 text-sm">Welcome back. Here&apos;s what&apos;s happening.</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="bg-surface border border-border rounded-xl p-6"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Icon size={18} className="text-primary" />
                                </div>
                                {stat.trend && (
                                    <span className="text-xs font-medium text-green-500">{stat.trend}</span>
                                )}
                            </div>
                            <p className="text-2xl font-bold text-text">{stat.value}</p>
                            <p className="text-xs text-text/50 mt-1">{stat.label}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Recent Orders + Quick Links */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-2 bg-surface border border-border rounded-xl overflow-hidden"
                >
                    <div className="flex items-center justify-between p-6 border-b border-border">
                        <h3 className="font-semibold">Recent Orders</h3>
                        <Link href="/admin/orders" className="text-xs text-primary hover:underline">View all →</Link>
                    </div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border bg-background/50">
                                <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Order</th>
                                <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Customer</th>
                                <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Total</th>
                                <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Status</th>
                                <th className="p-4 text-xs font-medium text-text/50 uppercase tracking-wider">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-background/30 transition-colors">
                                    <td className="p-4 text-sm font-medium">{order.id}</td>
                                    <td className="p-4 text-sm text-text/70">{order.customer}</td>
                                    <td className="p-4 text-sm font-medium">{order.total}</td>
                                    <td className="p-4"><StatusBadge status={order.status} /></td>
                                    <td className="p-4 text-sm text-text/50">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>

                {/* Quick links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-surface border border-border rounded-xl p-6"
                >
                    <h3 className="font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        <Link href="/admin/products" className="block w-full text-left px-4 py-3 rounded-lg text-sm text-text/70 hover:bg-background/50 hover:text-text transition-colors border border-border">
                            📦 Manage Products
                        </Link>
                        <Link href="/admin/orders" className="block w-full text-left px-4 py-3 rounded-lg text-sm text-text/70 hover:bg-background/50 hover:text-text transition-colors border border-border">
                            🛒 View All Orders
                        </Link>
                        <Link href="/admin/customers" className="block w-full text-left px-4 py-3 rounded-lg text-sm text-text/70 hover:bg-background/50 hover:text-text transition-colors border border-border">
                            👥 Customer List
                        </Link>
                        <Link href="/admin/settings" className="block w-full text-left px-4 py-3 rounded-lg text-sm text-text/70 hover:bg-background/50 hover:text-text transition-colors border border-border">
                            ⚙️ Store Settings
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
