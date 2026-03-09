"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { products as allProducts, formatPrice } from '@/data/products';

export default function AdminDashboard() {
    const products = allProducts.map(p => ({
        id: String(p.id),
        name: p.name,
        price: p.price,
        stock: p.stock,
        status: p.stock === 0 ? 'Out of Stock' : p.stock < 15 ? 'Low Stock' : 'Active',
    }));

    return (
        <div className="pt-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Products Management</h1>
                    <p className="text-text/60 text-sm">Manage your inventory, prices, and product details.</p>
                </div>
                <Button className="flex items-center gap-2">
                    <Plus size={16} />
                    Add Product
                </Button>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface rounded-xl border border-border overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border bg-background">
                                <th className="p-4 text-xs font-semibold text-text/50 uppercase tracking-wider">Product Name</th>
                                <th className="p-4 text-xs font-semibold text-text/50 uppercase tracking-wider">Price</th>
                                <th className="p-4 text-xs font-semibold text-text/50 uppercase tracking-wider">Stock</th>
                                <th className="p-4 text-xs font-semibold text-text/50 uppercase tracking-wider">Status</th>
                                <th className="p-4 text-xs font-semibold text-text/50 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-background/50 transition-colors">
                                    <td className="p-4 font-medium">{product.name}</td>
                                    <td className="p-4 text-text/70">{formatPrice(product.price)}</td>
                                    <td className="p-4 text-text/70">{product.stock}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${product.status === 'Active' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                            product.status === 'Low Stock' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                'bg-red-500/10 text-red-500 border-red-500/20'
                                            }`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="p-4 flex gap-2 justify-end">
                                        <button className="p-2 text-text/50 hover:text-primary transition-colors hover:bg-primary/10 rounded-md"><Edit2 size={16} /></button>
                                        <button className="p-2 text-text/50 hover:text-red-500 transition-colors hover:bg-red-500/10 rounded-md"><Trash2 size={16} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
