"use client";

import { motion } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

interface FiltersUIProps {
    categories: string[];
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    sortBy: string;
    onSortChange: (sort: string) => void;
}

const sortOptions = [
    { value: 'default', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low → High' },
    { value: 'price-desc', label: 'Price: High → Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'name', label: 'Name: A → Z' },
];

export default function FiltersUI({
    categories,
    activeCategory,
    onCategoryChange,
    sortBy,
    onSortChange,
}: FiltersUIProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12"
        >
            {/* Category pills */}
            <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => onCategoryChange(cat)}
                        className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                            ? 'text-background'
                            : 'bg-surface text-text/70 border border-border hover:border-primary/50 hover:text-text'
                            }`}
                    >
                        {activeCategory === cat && (
                            <motion.div
                                layoutId="filter-pill"
                                className="absolute inset-0 bg-primary rounded-full shadow-[0_0_15px_rgba(255,106,0,0.4)]"
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                            />
                        )}
                        <span className="relative z-10">{cat}</span>
                    </button>
                ))}
            </div>

            {/* Sort dropdown */}
            <div className="relative flex items-center gap-2 shrink-0">
                <SlidersHorizontal size={14} className="text-text/40" />
                <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="appearance-none bg-surface border border-border rounded-lg pl-3 pr-8 py-2 text-sm text-text/80 focus:outline-none focus:border-primary transition-colors cursor-pointer"
                >
                    {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-text/40 pointer-events-none" />
            </div>
        </motion.div>
    );
}
