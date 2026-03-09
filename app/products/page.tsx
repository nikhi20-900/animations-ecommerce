"use client";

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductGrid from '@/components/product/ProductGrid';
import FiltersUI from '@/components/product/FiltersUI';
import { products, getAllCategories, type Product } from '@/data/products';

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [sortBy, setSortBy] = useState('default');
    const categories = getAllCategories();

    const filteredProducts = useMemo(() => {
        let result: Product[] = [...products];

        // Filter by category
        if (activeCategory !== 'All') {
            result = result.filter((p) => p.category === activeCategory);
        }

        // Sort
        switch (sortBy) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                result = result.filter((p) => p.isNew).concat(result.filter((p) => !p.isNew));
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        return result;
    }, [activeCategory, sortBy]);

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Page Header */}
                <div className="mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-7xl font-bold tracking-tighter text-text mb-4"
                    >
                        LUMEN <span className="text-primary italic font-light">COLLECTION</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-text/60 max-w-2xl text-lg"
                    >
                        Engineered for performance, designed for the future. Explore our complete range of aerodynamic, ultra-lightweight footwear.
                    </motion.p>
                </div>

                {/* Filters */}
                <FiltersUI
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />

                {/* Results count */}
                <motion.p
                    key={`${activeCategory}-${sortBy}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-text/40 mb-8"
                >
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                    {activeCategory !== 'All' && ` in ${activeCategory}`}
                </motion.p>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <ProductGrid filteredProducts={filteredProducts} />
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-24"
                    >
                        <p className="text-xl text-text/50 mb-4">No products found</p>
                        <p className="text-text/30 mb-6">Try adjusting your filters.</p>
                        <button
                            onClick={() => { setActiveCategory('All'); setSortBy('default'); }}
                            className="text-primary text-sm font-medium hover:underline"
                        >
                            Clear all filters
                        </button>
                    </motion.div>
                )}

            </div>
        </div>
    );
}
