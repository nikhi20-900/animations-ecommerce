"use client";

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.2]);


    useEffect(() => {
        const ctx = gsap.context(() => {
            // Pinned section effect
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top top",
                end: "+=100%",
                pin: true,
                scrub: 1,
            });

            // Text reveal on scroll
            gsap.fromTo(
                ".story-text",
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top center",
                        end: "center center",
                        scrub: true,
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="h-screen w-full relative overflow-hidden bg-background flex items-center">
            {/* Background Image with Parallax Scale */}
            <motion.div
                style={{ scale: scaleImg }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-background/80 lg:bg-background/60 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000&auto=format&fit=crop"
                    alt="Brand Story Background"
                    className="w-full h-full object-cover filter grayscale opacity-30 mix-blend-lighten"
                />
            </motion.div>

            <div className="container mx-auto px-6 max-w-7xl relative z-20 flex flex-col lg:flex-row items-center justify-between gap-12">

                <div className="lg:w-1/2" ref={textRef}>
                    <h2 className="story-text text-5xl md:text-7xl font-bold tracking-tighter text-text mb-6">
                        BORN FROM <br />
                        <span className="text-primary">MOVEMENT.</span>
                    </h2>
                    <p className="story-text text-lg text-text/70 mb-6 max-w-lg leading-relaxed">
                        Every curve, every stitch, every fiber of the LUMEN design language is dictated by human kinetic energy. We didn't just design a shoe; we engineered a responsive extension of your body.
                    </p>
                    <p className="story-text text-lg text-text/70 mb-8 max-w-lg leading-relaxed">
                        Utilizing aerospace-grade materials and adaptive carbon-weave technology, we've created a silhouette that defies gravity and embraces the future.
                    </p>
                    <div className="story-text">
                        <Button variant="outline" size="lg" className="rounded-full border-primary/50 text-text hover:bg-primary hover:text-background transition-all">
                            Discover Our Process
                        </Button>
                    </div>
                </div>

                <div className="lg:w-1/2 flex justify-center lg:justify-end">
                    <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border border-primary/20 flex items-center justify-center animate-spin-slow">
                        <div className="absolute inset-4 rounded-full border border-primary/40 border-dashed animate-spin-reverse-slow"></div>
                        <div className="absolute inset-12 rounded-full border border-primary/60 border-dotted"></div>

                        <div className="absolute inset-0 flex items-center justify-center animate-none">
                            <div className="text-center">
                                <span className="block text-4xl font-black text-primary mb-1">X1</span>
                                <span className="block text-xs tracking-widest text-text/50 uppercase">Architecture</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
