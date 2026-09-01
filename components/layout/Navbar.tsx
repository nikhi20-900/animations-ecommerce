"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, User, Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Magnetic } from '@/components/motion/Magnetic';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import { TRANSITIONS, SPRING } from '@/lib/motion';

interface NavbarProps {
    onCartClick?: () => void;
    onSearchClick?: () => void;
}

const navLinks = [
    { name: 'Shop', href: '/products' },
    { name: 'Men', href: '/products?cat=men' },
    { name: 'Women', href: '/products?cat=women' },
    { name: 'Collections', href: '/products?cat=collections' },
];

export default function Navbar({ onCartClick, onSearchClick }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const { scrollY } = useScroll();
    const { totalItems } = useCart();
    const { user, isAdmin } = useAuth();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const scrolled = latest > 20;
        if (scrolled !== isScrolled) {
            setIsScrolled(scrolled);
        }
    });

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    // Close mobile menu on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMobileMenuOpen]);

    // Determine account target URL
    const accountHref = user ? (isAdmin ? '/admin' : '/account') : '/login';

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out",
                isScrolled
                    ? "bg-[#0B0B0C]/85 backdrop-blur-xl border-b border-white/[0.05] shadow-lg shadow-black/20 py-3"
                    : "bg-transparent border-b border-transparent py-5 md:py-6"
            )}
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={TRANSITIONS.moderate}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* ── Left: Brand Identity ── */}
                <Magnetic strength={0.15} className="z-10">
                    <Link
                        href="/"
                        className="group flex items-center gap-2 text-[15px] font-bold tracking-tight text-text focus-ring rounded-md py-1"
                        aria-label="LUMEN Home"
                    >
                        <span className="text-primary text-sm leading-none transition-transform duration-300 group-hover:rotate-45">
                            ◆
                        </span>
                        <span className="tracking-tighter font-extrabold text-base">LUMEN</span>
                    </Link>
                </Magnetic>

                {/* ── Center: Desktop Navigation ── */}
                <nav
                    className="hidden md:flex items-center gap-1 bg-white/[0.02] border border-white/[0.04] rounded-full px-2 py-1 backdrop-blur-sm"
                    aria-label="Main Navigation"
                >
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href || (link.href !== '/products' && pathname.startsWith(link.href));

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "relative px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 focus-ring rounded-full",
                                    isActive
                                        ? "text-text"
                                        : "text-text/60 hover:text-text"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-active-pill"
                                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.06]"
                                        transition={SPRING.gentle}
                                    />
                                )}
                                <span className="relative z-10">{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* ── Right: Actions ── */}
                <div className="flex items-center gap-1 sm:gap-2 z-10">

                    {/* Search Trigger (Desktop) */}
                    <button
                        type="button"
                        onClick={onSearchClick}
                        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full text-text/60 hover:text-text hover:bg-white/[0.05] border border-transparent hover:border-white/[0.05] transition-all text-xs font-medium focus-ring cursor-pointer"
                        aria-label="Search products (Cmd+K)"
                    >
                        <Search size={14} strokeWidth={1.75} />
                        <span className="hidden lg:inline text-[11px] text-text/40 tracking-wider">SEARCH</span>
                        <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-mono text-text/40 bg-white/[0.04] border border-white/[0.06] rounded">
                            ⌘K
                        </kbd>
                    </button>

                    {/* Account Icon */}
                    <Link
                        href={accountHref}
                        className="relative p-2 text-text/60 hover:text-text hover:bg-white/[0.05] rounded-full transition-colors focus-ring"
                        aria-label={user ? (isAdmin ? "Admin Dashboard" : "My Account") : "Sign In"}
                    >
                        <User size={16} strokeWidth={1.75} />
                        {user && (
                            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full ring-2 ring-background" />
                        )}
                    </Link>

                    {/* Cart Button */}
                    <Magnetic strength={0.2}>
                        <button
                            type="button"
                            onClick={onCartClick}
                            className="relative p-2 text-text/70 hover:text-text hover:bg-white/[0.05] rounded-full transition-colors focus-ring cursor-pointer"
                            aria-label={`Open Cart with ${totalItems} items`}
                        >
                            <ShoppingBag size={16} strokeWidth={1.75} />
                            <AnimatePresence mode="wait">
                                {totalItems > 0 && (
                                    <motion.span
                                        key={totalItems}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={SPRING.bouncy}
                                        className="absolute -top-0.5 -right-0.5 bg-primary text-background text-[9px] font-black h-4 min-w-4 px-1 rounded-full flex items-center justify-center leading-none pointer-events-none"
                                    >
                                        {totalItems}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </Magnetic>

                    {/* Shop Now CTA (Desktop) */}
                    <Magnetic strength={0.15} className="hidden md:block">
                        <Link
                            href="/products"
                            className="group flex items-center gap-1.5 bg-text text-background text-[13px] font-semibold px-4 py-2 rounded-full hover:bg-primary hover:text-text transition-all duration-200 focus-ring"
                        >
                            <span>Shop Now</span>
                            <ArrowRight
                                size={13}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                                strokeWidth={2}
                            />
                        </Link>
                    </Magnetic>

                    {/* Mobile Hamburger Toggle */}
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-text/80 hover:text-text hover:bg-white/[0.06] rounded-full transition-colors focus-ring cursor-pointer"
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <X size={20} strokeWidth={1.75} />
                        ) : (
                            <Menu size={20} strokeWidth={1.75} />
                        )}
                    </button>
                </div>
            </div>

            {/* ── Mobile Navigation Drawer ── */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={TRANSITIONS.fast}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 top-[60px] bg-background/80 backdrop-blur-md z-40 md:hidden"
                        />

                        {/* Menu Panel */}
                        <motion.div
                            initial={{ opacity: 0, y: -16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={TRANSITIONS.standard}
                            className="fixed top-[61px] left-0 right-0 bg-[#0B0B0C]/95 backdrop-blur-2xl border-b border-white/[0.08] shadow-2xl z-50 md:hidden p-6 max-h-[85vh] overflow-y-auto"
                        >
                            <StaggerContainer staggerDelay={0.05} initialDelay={0.05}>
                                {/* Links List */}
                                <nav className="flex flex-col gap-1.5 mb-6" aria-label="Mobile Navigation">
                                    {navLinks.map((link) => {
                                        const isActive = pathname === link.href;
                                        return (
                                            <StaggerItem key={link.name} yOffset={12}>
                                                <Link
                                                    href={link.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className={cn(
                                                        "flex items-center justify-between px-4 py-3 text-base font-medium rounded-xl transition-colors",
                                                        isActive
                                                            ? "bg-primary/15 text-primary font-semibold border border-primary/20"
                                                            : "text-text/70 hover:text-text hover:bg-white/[0.04]"
                                                    )}
                                                >
                                                    <span>{link.name}</span>
                                                    <ArrowRight size={14} className="text-text/30" />
                                                </Link>
                                            </StaggerItem>
                                        );
                                    })}
                                </nav>

                                {/* Quick Shortcuts */}
                                <StaggerItem yOffset={12}>
                                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.06] mb-6">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsMobileMenuOpen(false);
                                                onSearchClick?.();
                                            }}
                                            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-text/70 hover:text-text text-sm font-medium transition-colors cursor-pointer"
                                        >
                                            <Search size={16} />
                                            <span>Search</span>
                                        </button>
                                        <Link
                                            href={accountHref}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-text/70 hover:text-text text-sm font-medium transition-colors"
                                        >
                                            <User size={16} />
                                            <span>{user ? "Account" : "Sign In"}</span>
                                        </Link>
                                    </div>
                                </StaggerItem>

                                {/* Primary Shop CTA */}
                                <StaggerItem yOffset={12}>
                                    <Link
                                        href="/products"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center justify-center gap-2 w-full bg-text text-background text-sm font-semibold py-3.5 rounded-xl hover:bg-primary hover:text-text transition-all duration-200"
                                    >
                                        <span>Explore Collection</span>
                                        <ArrowRight size={15} />
                                    </Link>
                                </StaggerItem>
                            </StaggerContainer>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
