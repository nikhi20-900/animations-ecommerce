"use client";

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicProduct from '@/components/home/CinematicProduct';

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { value: "4.0", unit: "oz", label: "Featherweight" },
    { value: "60%", unit: "", label: "Energy Return" },
    { value: "∞", unit: "", label: "Style Points" },
];

export default function ScrollStory() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const line1Ref = useRef<HTMLParagraphElement>(null);
    const line2Ref = useRef<HTMLParagraphElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const scaleShoe = useTransform(scrollYProgress, [0.1, 0.55, 0.85, 1], [0.88, 1.06, 1.0, 0.92]);
    const opacity = useTransform(scrollYProgress, [0.05, 0.2, 0.85, 0.98], [0, 1, 1, 0]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Fade-in text lines with scrubbed scroll trigger
            if (line1Ref.current) {
                gsap.fromTo(line1Ref.current,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 65%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }

            if (line2Ref.current) {
                gsap.fromTo(line2Ref.current,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.15,
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 65%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }

            if (statsRef.current) {
                gsap.fromTo(statsRef.current.children,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
                        scrollTrigger: {
                            trigger: statsRef.current,
                            start: "top 80%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <motion.section
            ref={sectionRef}
            style={shouldReduceMotion ? undefined : { opacity }}
            className="relative py-28 md:py-44 bg-background overflow-hidden"
            id="features"
        >
            {/* Minimal grid lines (Apple-style) */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/[0.03]" />
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/[0.03]" />
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Top label */}
                <p className="text-center text-[11px] uppercase tracking-[0.35em] text-text/30 mb-16 md:mb-24">
                    The Science of Speed
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* ── Left: 2.5D Product Visual with Scrubbed Orbit ── */}
                    <div className="flex items-center justify-center order-2 lg:order-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] w-full">
                        <motion.div
                            style={shouldReduceMotion ? undefined : { scale: scaleShoe }}
                            className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] flex items-center justify-center"
                        >
                            {/* Orbital ambient lighting */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-[85%] h-[85%] rounded-full border border-primary/8 animate-spin-slow" />
                                <div className="w-[65%] h-[65%] rounded-full border border-dashed border-white/5" style={{ animation: "spin-slow 30s linear infinite reverse" }} />
                                <div className="absolute inset-[18%] rounded-full bg-primary/5 blur-3xl" />
                            </div>

                            {/* 2.5D Cinematic Product Component */}
                            <CinematicProduct
                                className="w-full h-full relative z-10"
                                interactive={!shouldReduceMotion}
                                showMetadata={false}
                                initialRotation={-12}
                            />
                        </motion.div>
                    </div>

                    {/* ── Right: Narrative & Stats ── */}
                    <div className="order-1 lg:order-2 text-center lg:text-left">
                        <p
                            ref={line1Ref}
                            className="text-display-lg font-black text-text tracking-tightest leading-[0.95] mb-2"
                            style={{ opacity: 0 }}
                        >
                            FeatherLight
                        </p>
                        <p
                            ref={line2Ref}
                            className="text-display-lg font-black text-gradient-orange tracking-tightest leading-[0.95] mb-8 md:mb-12"
                            style={{ opacity: 0 }}
                        >
                            Foam.
                        </p>
                        <p className="text-text/60 text-[15px] md:text-[17px] font-normal leading-relaxed max-w-md mx-auto lg:mx-0 mb-10 md:mb-12">
                            Our proprietary nitrogen-infused midsole delivers maximum energy return at a fraction of the weight — every stride propels you further.
                        </p>

                        {/* Stats row */}
                        <div ref={statsRef} className="flex items-center justify-center lg:justify-start gap-8 md:gap-14">
                            {stats.map((stat) => (
                                <div key={stat.label} className="text-center lg:text-left" style={{ opacity: 0 }}>
                                    <p className="text-3xl md:text-4xl font-black text-text tracking-tight">
                                        {stat.value}
                                        <span className="text-primary text-2xl font-bold">{stat.unit}</span>
                                    </p>
                                    <p className="text-[10px] uppercase tracking-wider text-text/40 mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </motion.section>
    );
}
