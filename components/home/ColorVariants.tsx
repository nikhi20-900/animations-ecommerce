"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const variants = [
    {
        id: 'onyx',
        name: 'Onyx Black',
        color: '#1a1a1a',
        accent: '#FF6A00',
        price: '$240',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop',
    },
    {
        id: 'chalk',
        name: 'Chalk White',
        color: '#E8E4DC',
        accent: '#FFB800',
        price: '$240',
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=900&auto=format&fit=crop',
    },
    {
        id: 'volt',
        name: 'Volt Orange',
        color: '#FF6A00',
        accent: '#FFB800',
        price: '$260',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=900&auto=format&fit=crop',
    },
    {
        id: 'phantom',
        name: 'Phantom Grey',
        color: '#5A6170',
        accent: '#9CA3AF',
        price: '$240',
        image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=900&auto=format&fit=crop',
    },
];

export default function ColorVariants() {
    const [activeId, setActiveId] = useState(variants[0].id);
    const active = variants.find(v => v.id === activeId)!;

    return (
        <section className="bg-background section-padding">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16 md:mb-24">
                    <p className="text-[11px] uppercase tracking-[0.35em] text-text/30 mb-4">LUMEN X1</p>
                    <h2 className="text-display-lg font-black text-text tracking-tightest">
                        Your Color.<br className="hidden sm:block" />
                        Your Story.
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* ── Shoe Image with cross-fade ── */}
                    <div className="relative flex items-center justify-center">
                        <div className="relative w-full max-w-md aspect-square">
                            {/* Color glow behind shoe */}
                            <motion.div
                                className="absolute inset-[10%] rounded-full blur-3xl opacity-20"
                                animate={{ backgroundColor: active.color }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                            />

                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeId}
                                    src={active.image}
                                    alt={`LUMEN X1 in ${active.name}`}
                                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] -rotate-6"
                                    initial={{ opacity: 0, scale: 0.93, rotateY: -8 }}
                                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                    exit={{ opacity: 0, scale: 0.96, rotateY: 8 }}
                                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* ── Color selector panel ── */}
                    <div className="text-center lg:text-left">
                        {/* Active color name */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeId}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            >
                                <p className="text-[11px] uppercase tracking-[0.35em] text-text/30 mb-2">Colorway</p>
                                <h3 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-1">
                                    {active.name}
                                </h3>
                                <p className="text-xl font-medium text-primary mb-10">{active.price}</p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Color swatches */}
                        <div className="flex items-center gap-3 justify-center lg:justify-start mb-10">
                            {variants.map((v) => (
                                <motion.button
                                    key={v.id}
                                    onClick={() => setActiveId(v.id)}
                                    whileTap={{ scale: 0.88 }}
                                    aria-label={v.name}
                                    className="relative flex items-center justify-center"
                                >
                                    {/* Outer ring when active */}
                                    {activeId === v.id && (
                                        <motion.div
                                            layoutId="swatch-ring"
                                            className="absolute inset-0 rounded-full ring-2 ring-offset-2 ring-offset-background ring-white/50"
                                            transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                                        />
                                    )}
                                    <span
                                        className="w-8 h-8 rounded-full border border-white/10 block transition-transform duration-200 hover:scale-110"
                                        style={{ backgroundColor: v.color }}
                                    />
                                </motion.button>
                            ))}
                        </div>

                        {/* Description */}
                        <p className="text-text/50 text-[15px] md:text-[16px] font-light leading-relaxed max-w-sm mx-auto lg:mx-0 mb-10">
                            Each colorway is applied using our precision dye-bonding process, ensuring fade-resistant color that stays vivid through thousands of miles.
                        </p>

                        {/* CTA */}
                        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start">
                            <button className="bg-text text-background text-[14px] font-semibold px-8 py-3.5 rounded-full hover:bg-primary hover:text-text transition-all duration-300 shadow-[0_2px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_4px_30px_rgba(255,106,0,0.3)]">
                                Add to Cart
                            </button>
                            <button className="text-text/50 text-[14px] font-medium hover:text-text transition-colors">
                                View all colorways →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
