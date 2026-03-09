"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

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

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 60);
    });

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
                isScrolled ? "glass-nav py-2.5" : "bg-transparent py-4",
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* ── Logo ── */}
                <Link
                    href="/"
                    className="text-[15px] font-semibold tracking-tight text-text/90 hover:text-text transition-colors duration-200 z-10 flex items-center gap-1.5"
                >
                    <span className="text-primary text-base leading-none">◆</span>
                    LUMEN
                </Link>

                {/* ── Center Nav Links (Desktop) ── */}
                <nav className="hidden md:flex items-center gap-0.5">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "relative px-4 py-2 text-[13px] font-medium rounded-md transition-colors duration-200",
                                    isActive
                                        ? "text-text"
                                        : "text-text/60 hover:text-text"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-active-bg"
                                        className="absolute inset-0 rounded-md bg-white/8"
                                        transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                                    />
                                )}
                                <span className="relative z-10">{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* ── Right Actions ── */}
                <div className="flex items-center gap-2 z-10">
                    <button
                        aria-label="Search"
                        onClick={onSearchClick}
                        className="hidden md:flex p-2 text-text/60 hover:text-text transition-colors duration-200 rounded-full hover:bg-white/5"
                    >
                        <Search size={16} strokeWidth={1.5} />
                    </button>

                    <motion.button
                        aria-label="Cart"
                        onClick={onCartClick}
                        className="relative p-2 text-text/60 hover:text-text transition-colors duration-200 rounded-full hover:bg-white/5"
                        whileTap={{ scale: 0.92 }}
                    >
                        <ShoppingBag size={16} strokeWidth={1.5} />
                        {totalItems > 0 && (
                            <motion.span
                                key={totalItems}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute top-1 right-1 bg-primary text-background text-[8px] font-bold h-3.5 w-3.5 rounded-full flex items-center justify-center leading-none"
                            >
                                {totalItems}
                            </motion.span>
                        )}
                    </motion.button>

                    {/* Shop CTA (desktop) */}
                    <Link
                        href="/products"
                        className="hidden md:flex ml-1 items-center text-[13px] font-medium bg-text text-background px-4 py-2 rounded-full hover:bg-primary hover:text-text transition-all duration-300"
                    >
                        Shop Now
                    </Link>

                    {/* Mobile hamburger */}
                    <button
                        aria-label="Menu"
                        className="md:hidden p-2 text-text/70 hover:text-text transition-colors rounded-full hover:bg-white/5"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
                    </button>
                </div>
            </div>

            {/* ── Mobile Menu ── */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-3 right-3 mt-2 glass-strong rounded-2xl p-4 shadow-2xl md:hidden"
                    >
                        <nav className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        "px-4 py-3 text-[15px] font-medium rounded-xl transition-colors",
                                        pathname === link.href
                                            ? "text-primary bg-primary/10"
                                            : "text-text/70 hover:text-text hover:bg-white/5"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="border-t border-white/8 mt-2 pt-3">
                                <Link
                                    href="/products"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block text-center bg-text text-background text-[14px] font-semibold py-3 rounded-xl hover:bg-primary hover:text-text transition-all"
                                >
                                    Shop Now
                                </Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
