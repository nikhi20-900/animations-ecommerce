"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from './ProductCard';
import { products as allProducts, formatPrice, type Product } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

interface ProductGridProps {
    filteredProducts?: Product[];
}

export default function ProductGrid({ filteredProducts }: ProductGridProps) {
    const displayProducts = filteredProducts || allProducts;
    const gridRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade in as the grid scrolls into view
            gsap.from(itemsRef.current, {
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 85%",
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out"
            });
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {displayProducts.map((product, i) => (
                <div
                    key={product.id}
                    ref={(el) => {
                        // Explicitly return void to satisfy TypeScript array ref
                        if (el) itemsRef.current[i] = el;
                    }}
                >
                    <ProductCard {...product} />
                </div>
            ))}
        </div>
    );
}
