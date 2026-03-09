"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';
import Link from 'next/link';

export default function CheckoutPage() {
    const { state, totalItems, subtotal, formattedSubtotal } = useCart();
    const cartItems = state.items;

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold tracking-tighter mb-12"
                >
                    SECURE CHECKOUT
                </motion.h1>

                {cartItems.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-24"
                    >
                        <p className="text-xl text-text/50 mb-6">Your cart is empty.</p>
                        <Link href="/products">
                            <Button className="rounded-full px-8">Continue Shopping</Button>
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Form Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="space-y-10"
                        >
                            {/* Contact Info */}
                            <section>
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm">1</span>
                                    Contact Information
                                </h2>
                                <div className="space-y-4">
                                    <input type="email" placeholder="Email Address" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                </div>
                            </section>

                            {/* Shipping Info */}
                            <section>
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm">2</span>
                                    Shipping Address
                                </h2>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="First Name" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                        <input type="text" placeholder="Last Name" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                    </div>
                                    <input type="text" placeholder="Address" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                    <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                    <div className="grid grid-cols-3 gap-4">
                                        <input type="text" placeholder="City" className="col-span-1 border border-border bg-surface rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                        <input type="text" placeholder="State/Province" className="col-span-1 border border-border bg-surface rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                        <input type="text" placeholder="ZIP/Postal" className="col-span-1 border border-border bg-surface rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                    </div>
                                </div>
                            </section>

                            {/* Payment Info */}
                            <section>
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm">3</span>
                                    Payment Method
                                </h2>
                                <div className="space-y-4">
                                    <input type="text" placeholder="Card Number" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="MM / YY" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                        <input type="text" placeholder="CVV" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                    </div>
                                    <input type="text" placeholder="Name on Card" className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors text-text placeholder:text-text/40" />
                                </div>
                            </section>

                        </motion.div>

                        {/* Summary Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="bg-surface border border-border rounded-2xl p-8 sticky top-32">
                                <h3 className="text-xl font-bold mb-6">ITEMS ({totalItems})</h3>

                                {/* Real items from cart */}
                                <div className="space-y-4 mb-8">
                                    {cartItems.map((item) => (
                                        <div key={`${item.product.id}-${item.size}`} className="flex gap-4 items-center">
                                            <div className="w-16 h-16 bg-background rounded-md flex-shrink-0 relative border border-border overflow-hidden">
                                                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                                <span className="absolute -top-2 -right-2 bg-text text-background text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full z-10">{item.quantity}</span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-semibold text-sm">{item.product.name}</p>
                                                <p className="text-text/50 text-xs">{item.size}</p>
                                            </div>
                                            <p className="font-semibold text-sm">{formatPrice(item.product.price * item.quantity)}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 text-sm text-text/80 mb-6 py-6 border-y border-border">
                                    <div className="flex justify-between"><span>Subtotal</span><span>{formattedSubtotal}</span></div>
                                    <div className="flex justify-between"><span>Shipping</span><span>{subtotal >= 150 ? 'Free' : '$12.00'}</span></div>
                                    <div className="flex justify-between"><span>Tax</span><span>{formatPrice(subtotal * 0.08)}</span></div>
                                </div>

                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-lg font-medium">Total</span>
                                    <span className="text-3xl font-bold">{formatPrice(subtotal + (subtotal >= 150 ? 0 : 12) + subtotal * 0.08)}</span>
                                </div>

                                <Button className="w-full h-14 text-lg">
                                    PLACE ORDER
                                </Button>
                            </div>
                        </motion.div>

                    </div>
                )}
            </div>
        </div>
    );
}
