"use client";

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        id: 'featherlight',
        eyebrow: 'Technology',
        headline: 'FeatherLight\nFoam.',
        body: 'Nitrogen-infused midsole technology weighing just 4 ounces — engineered at a molecular level for an impossibly light feel without sacrificing cushioning.',
        cta: 'Learn about cushioning',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
        imageAlt: 'LUMEN sole technology',
        tag: '4.0 oz',
        tagLabel: 'Weight',
        flip: false,
    },
    {
        id: 'energy-return',
        eyebrow: 'Performance',
        headline: 'Maximum\nEnergy Return.',
        body: 'Our compression-spring carbon plate stores and releases energy with each stride, giving you up to 60% more propulsive force. Feel the difference on your first run.',
        cta: 'Explore propulsion tech',
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop',
        imageAlt: 'LUMEN carbon plate technology',
        tag: '60%',
        tagLabel: 'Energy Return',
        flip: true,
    },
];

function FeatureBlock({ feature, index }: { feature: typeof features[0]; index: number }) {
    const blockRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: blockRef,
        offset: ["start end", "end start"],
    });
    const parallaxY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (textRef.current) {
                gsap.fromTo(
                    textRef.current.querySelectorAll('.reveal-item'),
                    { opacity: 0, y: 35 },
                    {
                        opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: "power3.out",
                        scrollTrigger: {
                            trigger: blockRef.current,
                            start: "top 70%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }
        }, blockRef);
        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={blockRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index > 0 ? 'mt-28 md:mt-40' : ''}`}
        >
            {/* Image side */}
            <div className={`relative ${feature.flip ? 'lg:order-2' : ''}`} ref={imgRef}>
                <div className="relative rounded-4xl overflow-hidden aspect-[4/3] bg-surface border border-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
                    <motion.div
                        style={{ y: parallaxY }}
                        className="absolute inset-0"
                    >
                        <img
                            src={feature.image}
                            alt={feature.imageAlt}
                            className="w-full h-[110%] object-cover object-center opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                    </motion.div>

                    {/* Stat chip */}
                    <div className="absolute bottom-5 left-5 glass rounded-2xl px-4 py-3">
                        <p className="text-xl font-black text-primary leading-none">{feature.tag}</p>
                        <p className="text-[10px] uppercase tracking-widest text-text/50 mt-0.5">{feature.tagLabel}</p>
                    </div>
                </div>
            </div>

            {/* Text side */}
            <div
                ref={textRef}
                className={`${feature.flip ? 'lg:order-1' : ''} text-center lg:text-left`}
            >
                <p className="reveal-item text-[11px] uppercase tracking-[0.35em] text-primary/80 mb-5 font-medium" style={{ opacity: 0 }}>
                    {feature.eyebrow}
                </p>
                <h2 className="reveal-item text-display-xl font-black text-text tracking-tightest leading-[0.95] mb-6 whitespace-pre-line" style={{ opacity: 0 }}>
                    {feature.headline}
                </h2>
                <p className="reveal-item text-[16px] md:text-[18px] text-text/50 font-light leading-relaxed max-w-md mx-auto lg:mx-0 mb-8" style={{ opacity: 0 }}>
                    {feature.body}
                </p>
                <div className="reveal-item" style={{ opacity: 0 }}>
                    <button className="group flex items-center gap-2 text-[14px] font-medium text-text/60 hover:text-primary transition-colors duration-200 mx-auto lg:mx-0">
                        {feature.cta}
                        <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function FeatureSection() {
    return (
        <section id="features" className="bg-background section-padding">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="text-center mb-24 md:mb-32">
                    <p className="text-[11px] uppercase tracking-[0.35em] text-text/30 mb-4">What makes us different</p>
                    <h2 className="text-display-lg font-black text-text tracking-tightest">
                        Built Different.
                    </h2>
                </div>

                {/* Feature blocks */}
                {features.map((feature, i) => (
                    <FeatureBlock key={feature.id} feature={feature} index={i} />
                ))}
            </div>
        </section>
    );
}
