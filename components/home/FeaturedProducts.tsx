"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard';
import { products as allProducts } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

// Show first 4 products as featured
const products = allProducts.slice(0, 4);

export default function FeaturedProducts() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (headerRef.current) {
                gsap.fromTo(headerRef.current,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 80%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }

            if (cardsRef.current.length) {
                gsap.fromTo(cardsRef.current,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 70%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const addToRefs = (el: HTMLDivElement | null) => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };

    return (
        <section ref={sectionRef} className="bg-background section-padding">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div ref={headerRef} className="flex items-end justify-between mb-14 md:mb-18" style={{ opacity: 0 }}>
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.35em] text-text/30 mb-3">This Season</p>
                        <h2 className="text-display-lg font-black text-text tracking-tightest">
                            Featured<br />Drops.
                        </h2>
                    </div>
                    <Link
                        href="/products"
                        className="hidden md:flex items-center gap-2 text-[13px] font-medium text-text/40 hover:text-primary transition-colors"
                    >
                        View all <span>→</span>
                    </Link>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {products.map((product) => (
                        <div key={product.id} ref={addToRefs} style={{ opacity: 0 }}>
                            <ProductCard {...product} />
                        </div>
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-10 flex justify-center md:hidden">
                    <Link
                        href="/products"
                        className="text-[13px] font-medium text-text/50 hover:text-primary transition-colors"
                    >
                        View all products →
                    </Link>
                </div>
            </div>
        </section>
    );
}
