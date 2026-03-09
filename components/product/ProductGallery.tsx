"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductGalleryProps {
    images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    return (
        <div className="flex flex-col md:flex-row gap-6 h-full">
            {/* Thumbnails */}
            <div className="flex md:flex-col order-2 md:order-1 gap-4 overflow-x-auto md:overflow-y-auto w-full md:w-24 hide-scrollbar">
                {images.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`relative flex-shrink-0 w-20 h-24 md:w-24 md:h-28 rounded-xl overflow-hidden border-2 transition-all duration-300 ${currentIndex === idx
                                ? 'border-primary shadow-[0_0_15px_rgba(255,106,0,0.4)]'
                                : 'border-transparent opacity-50 hover:opacity-100'
                            }`}
                    >
                        <div className="absolute inset-0 bg-surface/50 mix-blend-multiply"></div>
                        <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover mix-blend-luminosity" />
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="relative flex-1 order-1 md:order-2 bg-surface rounded-3xl overflow-hidden aspect-[4/5] md:aspect-auto border border-border">
                <div className="absolute inset-0 bg-gradient-to-tr from-background/40 to-transparent z-10 pointer-events-none"></div>
                <AnimatePresence mode="wait">
                    <motion.img
                        key={currentIndex}
                        src={images[currentIndex]}
                        alt="Product image"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full h-full object-cover object-center absolute inset-0 mix-blend-normal"
                    />
                </AnimatePresence>
            </div>
        </div>
    );
}
