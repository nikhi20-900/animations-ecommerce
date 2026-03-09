"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type Product } from '@/data/products';

interface WishlistContextType {
    items: Product[];
    isWishlisted: (productId: number) => boolean;
    toggleWishlist: (product: Product) => void;
    clearWishlist: () => void;
    count: number;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<Product[]>([]);

    const isWishlisted = useCallback(
        (productId: number) => items.some((p) => p.id === productId),
        [items]
    );

    const toggleWishlist = useCallback((product: Product) => {
        setItems((prev) =>
            prev.some((p) => p.id === product.id)
                ? prev.filter((p) => p.id !== product.id)
                : [...prev, product]
        );
    }, []);

    const clearWishlist = useCallback(() => setItems([]), []);

    return (
        <WishlistContext.Provider value={{ items, isWishlisted, toggleWishlist, clearWishlist, count: items.length }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const ctx = useContext(WishlistContext);
    if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
    return ctx;
}
