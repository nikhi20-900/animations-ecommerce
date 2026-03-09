"use client";

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import { products, formatPrice } from '@/data/products';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const results = useMemo(() => {
        if (!query.trim()) return [];
        const q = query.toLowerCase();
        return products.filter(
            (p) =>
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
        );
    }, [query]);

    // Focus input on open
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            setQuery('');
        }
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [isOpen, onClose]);

    // Cmd+K to open
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                if (!isOpen) onClose(); // parent toggles
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-background/85 backdrop-blur-md z-[80]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -20 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-[90]"
                    >
                        <div className="bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden">
                            {/* Search input */}
                            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
                                <Search size={18} className="text-text/40 shrink-0" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search products..."
                                    className="flex-1 bg-transparent text-text text-[16px] placeholder:text-text/30 focus:outline-none"
                                />
                                <button
                                    onClick={onClose}
                                    className="text-text/40 hover:text-text transition-colors shrink-0"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Results */}
                            <div className="max-h-[50vh] overflow-y-auto">
                                {query.trim() === '' ? (
                                    <div className="px-6 py-10 text-center">
                                        <p className="text-text/30 text-sm">Start typing to search the collection</p>
                                        <p className="text-text/20 text-xs mt-2">Try "performance", "limited", or "X1"</p>
                                    </div>
                                ) : results.length === 0 ? (
                                    <div className="px-6 py-10 text-center">
                                        <p className="text-text/40 text-sm">No results for "{query}"</p>
                                        <p className="text-text/25 text-xs mt-2">Try a different search term</p>
                                    </div>
                                ) : (
                                    <div className="py-2">
                                        {results.map((product, i) => (
                                            <Link
                                                key={product.id}
                                                href={`/products/${product.id}`}
                                                onClick={onClose}
                                            >
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.04 }}
                                                    className="flex items-center gap-4 px-6 py-3 hover:bg-background/50 transition-colors cursor-pointer"
                                                >
                                                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-background border border-border shrink-0">
                                                        <img
                                                            src={product.images[0]}
                                                            alt={product.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-text truncate">{product.name}</p>
                                                        <p className="text-xs text-text/40">{product.category}</p>
                                                    </div>
                                                    <p className="text-sm font-medium text-text/70 shrink-0">
                                                        {formatPrice(product.price)}
                                                    </p>
                                                </motion.div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer hint */}
                            <div className="px-6 py-3 border-t border-border flex items-center justify-between">
                                <p className="text-[11px] text-text/25">
                                    {results.length > 0 && `${results.length} result${results.length !== 1 ? 's' : ''}`}
                                </p>
                                <p className="text-[11px] text-text/25">
                                    Press <kbd className="px-1.5 py-0.5 rounded bg-background border border-border text-text/40 text-[10px] mx-1">ESC</kbd> to close
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
