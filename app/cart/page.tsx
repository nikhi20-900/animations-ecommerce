"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Minus, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';

export default function CartPage() {
    const { state, removeItem, updateQuantity, totalItems, subtotal, formattedSubtotal } = useCart();
    const cartItems = state.items;

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-7xl">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold tracking-tighter mb-12 flex items-center gap-4"
                >
                    <ShoppingBag className="w-10 h-10 text-primary" />
                    YOUR CART
                </motion.h1>

                {cartItems.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center py-24 text-center"
                    >
                        <ShoppingBag size={64} className="text-text/15 mb-6" />
                        <h2 className="text-2xl font-bold text-text/60 mb-3">Your cart is empty</h2>
                        <p className="text-text/40 mb-8 max-w-sm">
                            Explore our collection and add your favorite items to get started.
                        </p>
                        <Link href="/products">
                            <Button className="rounded-full px-8">
                                Explore Collection
                            </Button>
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Cart Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            <AnimatePresence>
                                {cartItems.map((item, index) => (
                                    <motion.div
                                        key={`${item.product.id}-${item.size}`}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex flex-col sm:flex-row gap-6 p-6 rounded-2xl bg-surface border border-border"
                                    >
                                        <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-background">
                                            <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                        </div>

                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-xl font-bold text-text">{item.product.name}</h3>
                                                    <p className="text-sm text-text/60 mt-1 uppercase tracking-wider">Size: {item.size}</p>
                                                </div>
                                                <button
                                                    onClick={() => removeItem(item.product.id, item.size)}
                                                    className="text-text/40 hover:text-red-500 transition-colors"
                                                >
                                                    <X size={20} />
                                                </button>
                                            </div>

                                            <div className="flex justify-between items-end mt-6">
                                                <div className="flex items-center gap-4 bg-background rounded-full px-4 py-2 border border-border">
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                                                        className="text-text/60 hover:text-primary transition-colors"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <motion.span
                                                        key={item.quantity}
                                                        initial={{ scale: 1.3, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        className="text-base font-medium w-6 text-center"
                                                    >
                                                        {item.quantity}
                                                    </motion.span>
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                                                        className="text-text/60 hover:text-primary transition-colors"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                                <p className="text-xl font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Order Summary */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-surface border border-border rounded-2xl p-8 h-fit lg:sticky lg:top-32"
                        >
                            <h3 className="text-2xl font-bold tracking-tight mb-6">ORDER SUMMARY</h3>

                            <div className="space-y-4 text-text/80 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                                    <span className="font-medium text-text">{formattedSubtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Estimated Shipping</span>
                                    <span className="text-green-500 font-medium">{subtotal >= 150 ? 'Free' : '$12.00'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Taxes</span>
                                    <span>Calculated at checkout</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center py-6 border-t border-border mb-6">
                                <span className="text-xl font-medium">Total</span>
                                <motion.span
                                    key={formattedSubtotal}
                                    initial={{ scale: 1.05, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-3xl font-bold text-primary"
                                >
                                    {formattedSubtotal}
                                </motion.span>
                            </div>

                            <Link href="/checkout" className="block w-full">
                                <Button className="w-full h-14 text-lg font-bold">
                                    PROCEED TO CHECKOUT
                                </Button>
                            </Link>

                            <p className="text-xs text-center text-text/50 mt-4 leading-relaxed">
                                By proceeding to checkout you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
}
