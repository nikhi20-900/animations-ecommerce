"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import SizeSelector from '@/components/product/SizeSelector';
import AddToCart from '@/components/product/AddToCart';
import { Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { type Product, formatPrice } from '@/data/products';

interface ProductInfoProps {
    product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
    const [selectedSize, setSelectedSize] = useState<string | null>(null);

    return (
        <div className="flex flex-col h-full lg:sticky lg:top-32">

            {/* Category & Title */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6"
            >
                <div className="flex justify-between items-center mb-2">
                    <p className="text-sm text-primary tracking-widest uppercase font-medium">{product.category}</p>
                    <div className="flex items-center gap-1 text-sm text-text/80">
                        <Star className="fill-secondary text-secondary w-4 h-4" />
                        <span className="font-semibold mt-0.5">{product.rating}</span>
                        <span className="text-text/50 mt-0.5">({product.reviewCount} reviews)</span>
                    </div>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text mb-4 leading-tight">
                    {product.name.split('—')[0]?.trim()}
                    <br />
                    <span className="text-text/50 font-medium tracking-tight">
                        {product.name.split('—')[1]?.trim().toUpperCase() || 'EDITION'}
                    </span>
                </h1>

                <p className="text-2xl md:text-3xl font-light text-text">{formatPrice(product.price)}</p>
            </motion.div>

            {/* Description */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-8"
            >
                <p className="text-text/70 leading-relaxed text-base md:text-lg">
                    {product.description}
                </p>
            </motion.div>

            {/* Selectors */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-8"
            >
                <SizeSelector
                    sizes={product.sizes}
                    selectedSize={selectedSize}
                    onSizeSelect={setSelectedSize}
                />
            </motion.div>

            {/* Actions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-10 w-full"
            >
                <AddToCart product={product} selectedSize={selectedSize} />
            </motion.div>

            {/* Value Props */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-border"
            >
                <div className="flex items-start gap-3 text-text/70">
                    <Truck className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-text">Free Express Delivery</p>
                        <p className="text-xs mt-1">On orders over $150</p>
                    </div>
                </div>
                <div className="flex items-start gap-3 text-text/70">
                    <RotateCcw className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-text">30-Day Returns</p>
                        <p className="text-xs mt-1">No questions asked, prepaid label included.</p>
                    </div>
                </div>
                <div className="flex items-start gap-3 text-text/70 sm:col-span-2 mt-2">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-text">LUMEN Kinetic Warranty™</p>
                        <p className="text-xs mt-1">2-year coverage against manufacturer defects.</p>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
