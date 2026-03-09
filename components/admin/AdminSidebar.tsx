"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, Menu, X, ChevronLeft } from 'lucide-react';

const links = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    function isActive(href: string) {
        if (href === '/admin') return pathname === '/admin' || pathname === '/admin/overview';
        return pathname.startsWith(href);
    }

    const sidebarContent = (
        <nav className="space-y-1 p-4">
            {links.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);
                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${active
                            ? 'bg-primary/15 text-primary'
                            : 'text-text/60 hover:text-text hover:bg-background/50'
                            }`}
                    >
                        <Icon size={18} />
                        {link.label}
                        {active && (
                            <motion.div
                                layoutId="admin-nav-indicator"
                                className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                            />
                        )}
                    </Link>
                );
            })}
        </nav>
    );

    return (
        <>
            {/* Mobile toggle */}
            <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden fixed top-20 left-4 z-50 p-2 bg-surface border border-border rounded-lg text-text/70 hover:text-text transition-colors"
            >
                <Menu size={20} />
            </button>

            {/* Mobile sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden"
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 left-0 h-full w-64 bg-surface border-r border-border z-50 lg:hidden"
                        >
                            <div className="flex items-center justify-between p-4 border-b border-border">
                                <Link href="/admin" className="font-bold text-lg" onClick={() => setIsOpen(false)}>
                                    LUMEN <span className="text-primary text-sm font-medium ml-1">Admin</span>
                                </Link>
                                <button onClick={() => setIsOpen(false)} className="p-1 text-text/60 hover:text-text">
                                    <X size={20} />
                                </button>
                            </div>
                            {sidebarContent}
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Desktop sidebar */}
            <aside className="hidden lg:block fixed top-0 left-0 h-screen w-64 bg-surface border-r border-border z-40">
                <div className="p-6 border-b border-border">
                    <Link href="/" className="flex items-center gap-2 text-text/50 text-xs hover:text-text transition-colors mb-3">
                        <ChevronLeft size={12} /> Back to Store
                    </Link>
                    <Link href="/admin" className="font-bold text-xl tracking-tight">
                        LUMEN <span className="text-primary text-sm font-medium ml-1">Admin</span>
                    </Link>
                </div>
                {sidebarContent}
            </aside>
        </>
    );
}
