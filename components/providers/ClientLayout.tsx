"use client";

import { useState, useEffect, useCallback } from 'react';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import SearchModal from '@/components/layout/SearchModal';
import BackToTop from '@/components/ui/BackToTop';
import { CartProvider, useCart } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { AuthProvider } from '@/context/AuthContext';

function LayoutInner({ children }: { children: React.ReactNode }) {
    const { state, openCart, closeCart } = useCart();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Cmd+K shortcut
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsSearchOpen((prev) => !prev);
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    const closeSearch = useCallback(() => setIsSearchOpen(false), []);

    return (
        <SmoothScrollProvider>
            <Navbar onCartClick={openCart} onSearchClick={() => setIsSearchOpen(true)} />
            <CartDrawer isOpen={state.isOpen} onClose={closeCart} />
            <SearchModal isOpen={isSearchOpen} onClose={closeSearch} />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
            <BackToTop />
        </SmoothScrollProvider>
    );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <CartProvider>
                <WishlistProvider>
                    <ToastProvider>
                        <LayoutInner>{children}</LayoutInner>
                    </ToastProvider>
                </WishlistProvider>
            </CartProvider>
        </AuthProvider>
    );
}
