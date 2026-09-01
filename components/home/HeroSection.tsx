"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Magnetic } from '@/components/motion/Magnetic';
import CinematicProduct from '@/components/home/CinematicProduct';
import { TRANSITIONS } from '@/lib/motion';

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    // ── Scroll Camera Parallax & Section Handoff ──
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const yText = useTransform(scrollYProgress, [0, 1], [0, 110]);
    const opacityText = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
    const yShoe = useTransform(scrollYProgress, [0, 1], [0, 60]);
    const scaleShoe = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
    const opacityShoe = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
    const opacityScrollCue = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const yBackground = useTransform(scrollYProgress, [0, 1], [0, 45]);

    // Entrance Animation Variants
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: shouldReduceMotion ? { duration: 0.3 } : TRANSITIONS.cinematic,
        },
    };

    const lineVariants = {
        hidden: { y: "100%", opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: shouldReduceMotion ? { duration: 0.3 } : TRANSITIONS.cinematic,
        },
    };

    return (
        <section
            ref={containerRef}
            className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-background select-none pt-24 md:pt-28 pb-8"
            aria-label="LUMEN Hero Product Showcase"
        >
            {/* ── Studio Atmosphere (Layer 1 Background) ── */}
            <motion.div
                style={shouldReduceMotion ? undefined : { y: yBackground, opacity: opacityShoe }}
                className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
            >
                {/* Subtle upper ambient highlight */}
                <div className="absolute top-0 right-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px]" />

                {/* Delicate coordinate grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-60" />
            </motion.div>

            {/* ── Main Composition Grid ── */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex-grow flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full py-6 md:py-10">

                    {/* ── Left Column: Typography & Action Hierarchy ── */}
                    <motion.div
                        style={shouldReduceMotion ? undefined : { y: yText, opacity: opacityText }}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="lg:col-span-6 flex flex-col items-start text-left z-20"
                    >
                        {/* Eyebrow Pill */}
                        <motion.div variants={itemVariants} className="mb-4 sm:mb-6">
                            <Badge variant="glass" pulse size="sm" className="px-3 py-1">
                                New Drop — Spring 2026
                            </Badge>
                        </motion.div>

                        {/* Confident Headline with Masked Reveals */}
                        <h1 className="font-display font-black text-display-xl lg:text-display-2xl text-text leading-[0.92] tracking-tightest mb-5 sm:mb-6 uppercase">
                            <span className="block overflow-hidden py-1">
                                <motion.span variants={lineVariants} className="block">
                                    Run
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden py-1">
                                <motion.span variants={lineVariants} className="block text-gradient-orange">
                                    Faster.
                                </motion.span>
                            </span>
                        </h1>

                        {/* Supporting Editorial Copy */}
                        <motion.p
                            variants={itemVariants}
                            className="text-text/60 text-body-base md:text-body-lg font-normal max-w-lg leading-relaxed mb-8 md:mb-10 text-pretty"
                        >
                            Engineered for motion. Crafted for the relentless.
                            Experience lightweight performance with responsive cushioning designed for speed.
                        </motion.p>

                        {/* CTA Cluster */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap items-center gap-4 sm:gap-6 w-full sm:w-auto"
                        >
                            <Magnetic strength={0.15}>
                                <Button asChild size="lg" variant="default" className="w-full sm:w-auto">
                                    <Link href="/products" className="group flex items-center gap-2">
                                        <span>Explore Collection</span>
                                        <ArrowRight
                                            size={16}
                                            className="transition-transform duration-200 group-hover:translate-x-1"
                                            strokeWidth={2}
                                        />
                                    </Link>
                                </Button>
                            </Magnetic>

                            <Link
                                href="#features"
                                className="text-xs uppercase tracking-wider text-text/50 hover:text-text transition-colors duration-200 py-2 focus-ring rounded-sm font-medium"
                            >
                                Technical Specs ↓
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* ── Right Column: Dominant 2.5D Product Focal Point ── */}
                    <div className="lg:col-span-6 relative flex items-center justify-center min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] w-full">
                        <motion.div
                            style={
                                shouldReduceMotion
                                    ? undefined
                                    : {
                                        y: yShoe,
                                        scale: scaleShoe,
                                        opacity: opacityShoe,
                                    }
                            }
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] flex items-center justify-center"
                        >
                            <CinematicProduct
                                className="w-full h-full"
                                interactive={true}
                                showMetadata={true}
                                initialRotation={-6}
                            />
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* ── Bottom Scroll Indicator ── */}
            <motion.div
                style={shouldReduceMotion ? undefined : { opacity: opacityScrollCue }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="relative z-10 flex flex-col items-center justify-center gap-1.5 pt-2"
                aria-hidden="true"
            >
                <span className="text-[10px] uppercase tracking-[0.3em] text-text/30 font-medium">
                    Scroll
                </span>
                <motion.div
                    animate={
                        shouldReduceMotion
                            ? undefined
                            : {
                                y: [0, 4, 0],
                            }
                    }
                    transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <ChevronDown size={14} className="text-text/30" strokeWidth={1.75} />
                </motion.div>
            </motion.div>
        </section>
    );
}
