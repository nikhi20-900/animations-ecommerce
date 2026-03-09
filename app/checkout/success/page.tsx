"use client";

import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function OrderSuccessPage() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-24 flex items-center justify-center">
            <div className="container mx-auto px-6 max-w-lg text-center">

                {/* Animated checkmark */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.8 }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 mb-2">
                        <CheckCircle2 size={48} className="text-green-500" />
                    </div>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl md:text-5xl font-black tracking-tighter text-text mb-4"
                >
                    Order Confirmed!
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-text/50 text-lg mb-3"
                >
                    Thank you for your purchase.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-text/40 text-sm mb-10"
                >
                    A confirmation email has been sent. Your order will be shipped within 2-3 business days.
                </motion.p>

                {/* Order details card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-surface border border-border rounded-2xl p-6 mb-8"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <Package size={18} className="text-primary" />
                        <p className="text-sm font-medium text-text">Order #LMN-2026-0309</p>
                    </div>
                    <div className="text-left space-y-3 text-sm text-text/60">
                        <div className="flex justify-between">
                            <span>Estimated Delivery</span>
                            <span className="text-text font-medium">Mar 12 – Mar 14, 2026</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span className="text-green-500 font-medium">Free Express</span>
                        </div>
                    </div>
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-col sm:flex-row gap-3 items-center justify-center"
                >
                    <Link href="/products">
                        <Button className="rounded-full px-8 flex items-center gap-2">
                            Continue Shopping <ArrowRight size={16} />
                        </Button>
                    </Link>
                    <Link href="/">
                        <Button variant="outline" className="rounded-full px-8">
                            Back to Home
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
