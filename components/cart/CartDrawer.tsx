"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    const { state, removeItem, updateQuantity, totalItems, subtotal, formattedSubtotal } = useCart();
    const cartItems = state.items;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-surface border-l border-border z-[70] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-border">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <ShoppingBag size={24} className="text-primary" />
                                YOUR CART <span className="text-text/50 font-medium text-sm">({totalItems})</span>
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-background rounded-full transition-colors text-text/80 hover:text-text cursor-pointer"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {cartItems.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex flex-col items-center justify-center h-full text-center"
                                >
                                    <ShoppingBag size={48} className="text-text/20 mb-4" />
                                    <p className="text-lg font-medium text-text/50 mb-2">Your cart is empty</p>
                                    <p className="text-sm text-text/30 mb-6">Looks like you haven't added anything yet.</p>
                                    <Link href="/products" onClick={onClose}>
                                        <Button variant="outline" className="rounded-full">
                                            Continue Shopping
                                        </Button>
                                    </Link>
                                </motion.div>
                            ) : (
                                <AnimatePresence>
                                    {cartItems.map((item, index) => (
                                        <motion.div
                                            key={`${item.product.id}-${item.size}`}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                                            transition={{ delay: index * 0.05 }}
                                            className="flex gap-4 p-4 rounded-xl border border-border bg-background"
                                        >
                                            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
                                                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="flex flex-col flex-1 justify-between">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="font-semibold text-text">{item.product.name}</h3>
                                                        <p className="text-xs text-text/60 mt-1">Size: {item.size}</p>
                                                    </div>
                                                    <p className="font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
                                                </div>

                                                <div className="flex justify-between items-end mt-4">
                                                    <div className="flex items-center gap-3 bg-surface rounded-full px-3 py-1 border border-border">
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                                                            className="text-text/60 hover:text-text p-1"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <motion.span
                                                            key={item.quantity}
                                                            initial={{ scale: 1.3, opacity: 0 }}
                                                            animate={{ scale: 1, opacity: 1 }}
                                                            className="text-sm font-medium w-4 text-center"
                                                        >
                                                            {item.quantity}
                                                        </motion.span>
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                                                            className="text-text/60 hover:text-text p-1"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeItem(item.product.id, item.size)}
                                                        className="text-xs text-text/50 underline hover:text-primary transition-colors"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>

                        {/* Footer — only show when items exist */}
                        {cartItems.length > 0 && (
                            <div className="p-6 border-t border-border bg-background/50">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-lg text-text/80">Subtotal</span>
                                    <motion.span
                                        key={formattedSubtotal}
                                        initial={{ scale: 1.1, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-2xl font-bold uppercase"
                                    >
                                        {formattedSubtotal}
                                    </motion.span>
                                </div>
                                <p className="text-xs text-text/50 mb-6 text-center">Shipping and taxes calculated at checkout.</p>

                                <div className="flex flex-col gap-3">
                                    <Link href="/cart" onClick={onClose} className="w-full">
                                        <Button variant="outline" className="w-full h-12">View Cart</Button>
                                    </Link>
                                    <Link href="/checkout" onClick={onClose} className="w-full">
                                        <Button className="w-full h-14 text-lg bg-text text-background font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,106,0,0.4)] hover:bg-primary transition-all">
                                            Checkout Fast
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
