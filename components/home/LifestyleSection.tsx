"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

const shots = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1600&auto=format&fit=crop',
        headline: 'Born for\nthe Streets.',
        sub: 'Urban. Untamed.',
        span: 'col-span-1 lg:col-span-2 row-span-2',
        aspect: 'aspect-[16/10] lg:aspect-auto lg:h-full',
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=900&auto=format&fit=crop',
        headline: 'Track Ready.',
        sub: 'Speed personified.',
        span: 'col-span-1',
        aspect: 'aspect-square',
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=900&auto=format&fit=crop',
        headline: 'Everyday Icon.',
        sub: 'Wear it your way.',
        span: 'col-span-1',
        aspect: 'aspect-square',
    },
];

function ShotCard({ shot, index }: { shot: typeof shots[0]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

    return (
        <motion.div
            ref={ref}
            className={`relative overflow-hidden rounded-4xl group cursor-pointer ${shot.span} border border-white/5`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className={`relative w-full overflow-hidden ${shot.aspect}`}>
                <motion.img
                    style={{ scale: scaleImg }}
                    src={shot.image}
                    alt={shot.headline.replace('\n', ' ')}
                    className="w-full h-full object-cover object-center"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

                {/* Text overlay */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.12 + 0.3 }}
                    >
                        <p className="text-[10px] uppercase tracking-[0.3em] text-text/50 mb-2">{shot.sub}</p>
                        <h3 className="text-xl md:text-2xl font-black text-text tracking-tight whitespace-pre-line leading-tight">
                            {shot.headline}
                        </h3>
                    </motion.div>

                    {/* Hover CTA */}
                    <motion.div
                        className="mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400"
                    >
                        <span className="text-[12px] font-medium text-primary">
                            Shop now →
                        </span>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

export default function LifestyleSection() {
    return (
        <section className="bg-background section-padding">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="flex items-end justify-between mb-12 md:mb-16">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.35em] text-text/30 mb-3">Seen in the Wild</p>
                        <h2 className="text-display-lg font-black text-text tracking-tightest">
                            Every<br />Environment.
                        </h2>
                    </div>
                    <Link
                        href="/products"
                        className="hidden md:flex items-center gap-2 text-[13px] font-medium text-text/40 hover:text-primary transition-colors"
                    >
                        Shop all <span>→</span>
                    </Link>
                </div>

                {/* Mosaic grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-4 lg:h-[680px]">
                    {shots.map((shot, i) => (
                        <ShotCard key={shot.id} shot={shot} index={i} />
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-8 flex justify-center md:hidden">
                    <Link href="/products" className="text-[13px] font-medium text-text/50 hover:text-primary transition-colors">
                        Shop all styles →
                    </Link>
                </div>
            </div>
        </section>
    );
}
