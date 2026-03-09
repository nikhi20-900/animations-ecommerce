"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

// Stagger variants for entrance animation
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
};
const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: {
        opacity: 1, y: 0, filter: "blur(0px)",
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }
    }
};

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    // Parallax transforms on scroll
    const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const opacityContent = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
    const scaleShoe = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background"
        >
            {/* ── Ambient Glow Background ── */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[900px] h-[700px]">
                    <div className="w-full h-full rounded-full bg-primary/20 blur-[140px] animate-aurora-pulse" />
                </div>
                <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px]">
                    <div className="w-full h-full rounded-full bg-secondary/10 blur-[120px] animate-aurora-drift" />
                </div>
                <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px]">
                    <div className="w-full h-full rounded-full bg-primary/15 blur-[100px] animate-aurora-drift-reverse" />
                </div>
            </div>

            {/* ── Main Content ── */}
            <motion.div
                style={{ y: yText, opacity: opacityContent }}
                className="relative z-10 text-center px-6 w-full max-w-6xl mx-auto flex flex-col items-center pt-28 pb-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Eyebrow label */}
                <motion.p
                    variants={itemVariants}
                    className="text-[11px] md:text-xs font-medium tracking-[0.35em] text-text/40 uppercase mb-6 md:mb-8"
                >
                    New Drop — Spring 2026
                </motion.p>

                {/* Main Headline — Apple-style massive type */}
                <motion.h1
                    variants={itemVariants}
                    className="font-display font-black text-display-2xl text-text text-balance leading-[0.92] tracking-tightest mb-5 md:mb-6"
                >
                    Run
                    <br />
                    <span className="text-gradient-orange">Faster.</span>
                </motion.h1>

                {/* Sub headline */}
                <motion.p
                    variants={itemVariants}
                    className="text-[15px] md:text-[17px] text-text/50 font-light max-w-md leading-relaxed mb-10 md:mb-12 tracking-tight"
                >
                    Engineered for Motion.
                    <br className="hidden sm:block" />
                    Crafted for the relentless.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
                >
                    <Link
                        href="/products"
                        className="group relative flex items-center gap-2 bg-text text-background text-[14px] font-semibold px-8 py-3.5 rounded-full overflow-hidden hover:bg-primary hover:text-text transition-all duration-300 shadow-[0_2px_20px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_30px_rgba(255,106,0,0.3)]"
                    >
                        <span>Explore Collection</span>
                        <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200">→</span>
                    </Link>
                    <Link
                        href="#features"
                        className="flex items-center gap-2 text-text/60 text-[14px] font-medium hover:text-text transition-colors duration-200"
                    >
                        Learn more
                    </Link>
                </motion.div>
            </motion.div>

            {/* ── Cinematic Shoe Image ── */}
            <motion.div
                style={{ opacity: opacityContent }}
                className="relative z-10 w-full max-w-5xl mx-auto px-6 mt-2"
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Glass card frame */}
                <div className="relative rounded-4xl overflow-hidden border border-white/8 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                    <div className="aspect-[21/9] relative overflow-hidden bg-gradient-to-b from-surface to-background">

                        {/* Background texture */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

                        {/* Shoe showcase image */}
                        <motion.div
                            style={{ scale: scaleShoe }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <motion.img
                                animate={{ y: [-8, 8, -8] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
                                alt="LUMEN X1 — Flagship"
                                className="w-[55%] md:w-[45%] h-auto object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)] -rotate-6"
                            />
                        </motion.div>

                        {/* Bottom gradient fade */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />

                        {/* Corner info chips */}
                        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-text/40 mb-1">Flagship</p>
                                <p className="text-xl md:text-2xl font-bold text-text tracking-tight">LUMEN X1</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] uppercase tracking-[0.3em] text-text/40 mb-1">From</p>
                                <p className="text-xl md:text-2xl font-bold text-primary">$240</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating glass side cards */}
                <motion.div
                    animate={{ y: [-6, 6, -6] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                    className="absolute -left-4 top-1/2 -translate-y-1/2 hidden lg:block"
                >
                    <div className="glass rounded-2xl p-4 w-44 shadow-xl">
                        <p className="text-[9px] uppercase tracking-widest text-text/40 mb-1.5">New Arrival</p>
                        <p className="text-sm font-semibold text-text">LUMEN ARC</p>
                        <p className="text-primary font-medium text-sm mt-1">$210</p>
                    </div>
                </motion.div>

                <motion.div
                    animate={{ y: [6, -6, 6] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    className="absolute -right-4 top-1/3 -translate-y-1/2 hidden lg:block"
                >
                    <div className="glass rounded-2xl p-4 w-44 shadow-xl">
                        <p className="text-[9px] uppercase tracking-widest text-text/40 mb-1.5">Best Seller</p>
                        <p className="text-sm font-semibold text-text">LUMEN VEX</p>
                        <p className="text-primary font-medium text-sm mt-1">$280</p>
                    </div>
                </motion.div>
            </motion.div>

            {/* ── Scroll Indicator ── */}
            <motion.div
                style={{ opacity: opacityContent }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
            >
                <span className="text-[10px] uppercase tracking-[0.3em] text-text/30">Scroll</span>
                <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown size={16} className="text-text/30" strokeWidth={1.5} />
                </motion.div>
            </motion.div>
        </section>
    );
}
