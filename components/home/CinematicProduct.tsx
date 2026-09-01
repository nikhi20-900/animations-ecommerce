"use client";

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useSpring, useMotionValue, useTransform, useReducedMotion, type MotionValue } from 'framer-motion';
import { products } from '@/data/products';

interface CinematicProductProps {
    className?: string;
    scrollProgress?: MotionValue<number>;
    showMetadata?: boolean;
    interactive?: boolean;
    scale?: number;
    initialRotation?: number;
}

export default function CinematicProduct({
    className = "w-full h-full",
    scrollProgress,
    showMetadata = true,
    interactive = true,
    scale = 1,
    initialRotation = -6,
}: CinematicProductProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const [isTouch, setIsTouch] = useState(false);

    // Primary flagship product from repository dataset
    const flagship = products[0];

    // Detect touch devices to disable expensive mouse tracking
    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsTouch(window.matchMedia('(hover: none)').matches || 'ontouchstart' in window);
        }
    }, []);

    // ── Pointer Depth Physics (Desktop Only) ──
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 80, damping: 20 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Map pointer movement into subtle 3D perspective angles
    const shoeRotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
    const shoeRotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
    const shoeTranslateX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
    const shoeTranslateY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

    // Counter-translating shadow & dynamic spotlight
    const shadowTranslateX = useTransform(springX, [-0.5, 0.5], [10, -10]);
    const shadowScale = useTransform(springY, [-0.5, 0.5], [0.9, 1.1]);
    const shadowOpacity = useTransform(springY, [-0.5, 0.5], [0.45, 0.7]);
    const lightTranslateX = useTransform(springX, [-0.5, 0.5], [-24, 24]);
    const lightTranslateY = useTransform(springY, [-0.5, 0.5], [-18, 18]);

    // Floating metadata chip parallax
    const chipTranslateX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
    const chipTranslateY = useTransform(springY, [-0.5, 0.5], [-14, 14]);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || isTouch || !interactive || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(normX);
        mouseY.set(normY);
    }, [shouldReduceMotion, isTouch, interactive, mouseX, mouseY]);

    const handleMouseLeave = useCallback(() => {
        mouseX.set(0);
        mouseY.set(0);
    }, [mouseX, mouseY]);

    const isInteractive = interactive && !isTouch && !shouldReduceMotion;

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative flex items-center justify-center select-none ${className}`}
        >
            {/* ── LAYER 1 & 2: Studio Lighting & Atmosphere ── */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
                {/* Dynamic Studio Spotlight */}
                <motion.div
                    style={isInteractive ? { x: lightTranslateX, y: lightTranslateY } : undefined}
                    className="w-[380px] sm:w-[500px] lg:w-[680px] h-[380px] sm:h-[500px] lg:h-[680px] rounded-full bg-gradient-to-tr from-primary/18 via-secondary/10 to-transparent blur-[120px] opacity-75"
                />
                {/* Subtle Specular Halo */}
                <div className="absolute w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full bg-white/[0.04] blur-[80px]" />
            </div>

            {/* ── LAYER 3 & 4: CSS 3D Perspective Shoe Stack ── */}
            <div className="relative z-10 w-full h-full flex items-center justify-center [perspective:1200px]">
                <motion.div
                    style={
                        isInteractive
                            ? {
                                rotateX: shoeRotateX,
                                rotateY: shoeRotateY,
                                x: shoeTranslateX,
                                y: shoeTranslateY,
                            }
                            : undefined
                    }
                    className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d]"
                >
                    {/* Organic floating pulse */}
                    <motion.div
                        animate={
                            shouldReduceMotion
                                ? undefined
                                : {
                                    y: [-6, 6, -6],
                                }
                        }
                        transition={{
                            duration: 5.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        style={{ scale }}
                        className="relative flex items-center justify-center w-full max-w-[480px] lg:max-w-[560px]"
                    >
                        {/* High-Resolution 2.5D Product Visual */}
                        <img
                            src="/products/nano_banana_shoe.png"
                            alt="LUMEN Flagship Runner"
                            style={{ transform: `rotate(${initialRotation}deg)` }}
                            className="w-[88%] sm:w-[84%] lg:w-[94%] h-auto object-contain drop-shadow-[0_36px_64px_rgba(0,0,0,0.85)] select-none pointer-events-none"
                            loading="eager"
                            fetchPriority="high"
                        />
                    </motion.div>
                </motion.div>

                {/* ── LAYER 3: Realistic Reactive Contact Shadow ── */}
                <motion.div
                    style={
                        isInteractive
                            ? {
                                x: shadowTranslateX,
                                scale: shadowScale,
                                opacity: shadowOpacity,
                            }
                            : undefined
                    }
                    className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-[72%] sm:w-[65%] h-8 sm:h-10 bg-black/75 blur-xl rounded-[100%] pointer-events-none z-0"
                />
            </div>

            {/* ── LAYER 5: Floating Technical Metadata Chip ── */}
            {showMetadata && flagship && (
                <motion.div
                    style={isInteractive ? { x: chipTranslateX, y: chipTranslateY } : undefined}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="absolute bottom-2 right-2 sm:right-6 z-20 hidden sm:block pointer-events-none"
                >
                    <div className="glass-strong rounded-2xl p-3.5 sm:p-4 border border-white/[0.08] shadow-2xl backdrop-blur-xl pointer-events-auto">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <p className="text-[10px] uppercase tracking-wider text-text/50 font-medium">
                                Flagship Edition
                            </p>
                        </div>
                        <p className="text-sm font-semibold text-text tracking-tight">
                            {flagship.name}
                        </p>
                        <p className="text-primary font-bold text-sm mt-0.5">
                            ₹{flagship.price.toLocaleString('en-IN')}
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
