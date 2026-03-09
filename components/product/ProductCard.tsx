"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { formatPrice, getProductById } from '@/data/products';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
    id: string | number;
    name: string;
    price: string | number;
    category: string;
    image?: string;
    images?: string[];
    isNew?: boolean;
}

export default function ProductCard({ id, name, price, category, image, images, isNew }: ProductCardProps) {
    const displayImage = image || (images && images[0]) || '';
    const displayPrice = typeof price === 'number' ? formatPrice(price) : price;
    const { isWishlisted, toggleWishlist } = useWishlist();
    const numericId = typeof id === 'string' ? parseInt(id) : id;
    const wishlisted = isWishlisted(numericId);

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const product = getProductById(numericId);
        if (product) toggleWishlist(product);
    };

    return (
        <Link href={`/products/${id}`} className="group block">
            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface mb-5 border border-white/5 transition-all duration-500 group-hover:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.5)] group-hover:-translate-y-1.5">

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Image with subtle zoom */}
                <img
                    src={displayImage}
                    alt={name}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />

                {/* Tags */}
                <div className="absolute top-4 left-4 flex gap-2 z-20">
                    {isNew && (
                        <span className="glass text-[10px] uppercase tracking-widest text-primary px-3 py-1 rounded-full font-medium">
                            New
                        </span>
                    )}
                    <span className="glass text-[10px] uppercase tracking-widest text-text/60 px-3 py-1 rounded-full">
                        {category}
                    </span>
                </div>

                {/* Wishlist heart */}
                <button
                    onClick={handleWishlist}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full glass opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <motion.div
                        animate={{ scale: wishlisted ? [1, 1.3, 1] : 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Heart
                            size={16}
                            className={wishlisted ? 'fill-red-500 text-red-500' : 'text-text/70'}
                        />
                    </motion.div>
                </button>

                {/* Quick Add — slides up on hover */}
                <motion.div
                    className="absolute bottom-4 left-4 right-4 z-20 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400"
                >
                    <button
                        onClick={(e) => e.preventDefault()}
                        className="w-full glass-strong text-text text-[13px] font-semibold py-3 rounded-2xl hover:bg-primary hover:text-background transition-all duration-200"
                    >
                        Quick Add
                    </button>
                </motion.div>
            </div>

            {/* Product Info */}
            <div className="flex justify-between items-start px-1">
                <div>
                    <h3 className="text-[14px] md:text-[15px] font-medium text-text/90 group-hover:text-primary transition-colors duration-200 leading-snug">
                        {name}
                    </h3>
                </div>
                <p className="text-[14px] md:text-[15px] font-medium text-text/70 ml-4 shrink-0">
                    {displayPrice}
                </p>
            </div>
        </Link>
    );
}
