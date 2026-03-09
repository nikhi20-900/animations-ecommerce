"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

interface SizeSelectorProps {
    sizes: string[];
    selectedSize: string | null;
    onSizeSelect: (size: string) => void;
}

export default function SizeSelector({ sizes, selectedSize, onSizeSelect }: SizeSelectorProps) {
    return (
        <div className="mb-8 pl-1">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-medium text-text uppercase tracking-wider">Select Size</h4>
                <button className="text-xs text-text/60 underline hover:text-primary transition-colors">Size Guide</button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                        <button
                            key={size}
                            onClick={() => onSizeSelect(size)}
                            className={`relative h-12 rounded-lg border flex items-center justify-center text-sm font-medium transition-all duration-300 ${isSelected
                                ? 'border-primary text-background'
                                : 'border-border text-text hover:border-primary/50'
                                }`}
                        >
                            {/* Background Fill Animation */}
                            {isSelected && (
                                <motion.div
                                    layoutId="size-indicator"
                                    className="absolute inset-0 bg-primary rounded-lg -z-0 shadow-[0_0_15px_rgba(255,106,0,0.5)]"
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{size}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
