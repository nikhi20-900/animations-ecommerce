"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export default function AdminSettingsPage() {
    return (
        <div className="pt-8 max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
            <p className="text-text/60 text-sm mb-8">Configure your store preferences.</p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                {/* Store Info */}
                <div className="bg-surface border border-border rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Store Information</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-text/60 mb-1.5">Store Name</label>
                            <input type="text" defaultValue="LUMEN" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm text-text/60 mb-1.5">Tagline</label>
                            <input type="text" defaultValue="Engineered for the future" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm text-text/60 mb-1.5">Support Email</label>
                            <input type="email" defaultValue="hello@lumen.shoes" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors" />
                        </div>
                    </div>
                </div>

                {/* Shipping */}
                <div className="bg-surface border border-border rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Shipping</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-text/60 mb-1.5">Free Shipping Threshold</label>
                            <input type="text" defaultValue="$150.00" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm text-text/60 mb-1.5">Standard Shipping Rate</label>
                            <input type="text" defaultValue="$12.00" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button className="px-8">Save Changes</Button>
                </div>
            </motion.div>
        </div>
    );
}
