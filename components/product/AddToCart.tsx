"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { type Product, formatPrice } from '@/data/products';

interface AddToCartProps {
    product: Product;
    selectedSize: string | null;
}

export default function AddToCart({ product, selectedSize }: AddToCartProps) {
    const { addItem } = useCart();
    const [isAdding, setIsAdding] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        if (!selectedSize) return;

        setIsAdding(true);

        setTimeout(() => {
            addItem(product, selectedSize);
            setIsAdding(false);
            setIsAdded(true);

            setTimeout(() => {
                setIsAdded(false);
            }, 2500);
        }, 500);
    };

    return (
        <div className="w-full space-y-3">
            {!selectedSize && (
                <p className="text-sm text-text/40">Please select a size first</p>
            )}
            <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={isAdding || isAdded || !selectedSize}
                className={`w-full h-14 text-lg font-bold rounded-xl transition-all duration-300 relative overflow-hidden ${isAdded
                    ? 'bg-green-500 text-white hover:bg-green-600 shadow-[0_0_20px_rgba(34,197,94,0.4)]'
                    : !selectedSize
                        ? 'bg-text/30 text-background/60 cursor-not-allowed'
                        : 'bg-primary text-background shadow-[0_0_20px_rgba(255,106,0,0.3)] hover:shadow-[0_0_30px_rgba(255,106,0,0.5)] border-none'
                    }`}
            >
                <AnimatePresence mode="wait">
                    {isAdding ? (
                        <motion.div
                            key="adding"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="flex items-center gap-2"
                        >
                            <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                            Adding...
                        </motion.div>
                    ) : isAdded ? (
                        <motion.div
                            key="added"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="flex items-center gap-2"
                        >
                            <Check size={20} />
                            Added to Cart
                        </motion.div>
                    ) : (
                        <motion.div
                            key="default"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="flex items-center gap-2"
                        >
                            <ShoppingBag size={20} />
                            Add to Cart — {formatPrice(product.price)}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Swipe overlay effect triggered on 'isAdded' */}
                {isAdded && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full bg-white/20 skew-x-12"
                    />
                )}
            </Button>
        </div>
    );
}
