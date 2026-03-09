"use client";

import Link from 'next/link';
import { Instagram, Twitter, Youtube, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const cols = [
    {
        title: 'Shop',
        links: [
            { name: 'All Products', href: '/products' },
            { name: 'New Arrivals', href: '/products?sort=new' },
            { name: 'Best Sellers', href: '/products?sort=popular' },
            { name: 'Limited Edition', href: '/products?cat=limited' },
            { name: 'Sale', href: '/products?sale=true' },
        ]
    },
    {
        title: 'Collections',
        links: [
            { name: 'Performance', href: '/products?cat=performance' },
            { name: 'Lifestyle', href: '/products?cat=lifestyle' },
            { name: 'Men', href: '/products?cat=men' },
            { name: 'Women', href: '/products?cat=women' },
        ]
    },
    {
        title: 'Help',
        links: [
            { name: 'Size Guide', href: '#' },
            { name: 'Shipping & Returns', href: '#' },
            { name: 'FAQ', href: '#' },
            { name: 'Contact Us', href: '#' },
            { name: 'Track Order', href: '#' },
        ]
    },
];

const socials = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Twitter, label: 'Twitter / X', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
    }
};

export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/[0.05]">
            {/* Main footer content */}
            <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16"
                >

                    {/* Brand column */}
                    <motion.div variants={itemVariants} className="col-span-2 md:col-span-1">
                        <Link href="/" className="text-[17px] font-bold tracking-tight text-text/90 flex items-center gap-1.5 mb-5">
                            <span className="text-primary text-base">◆</span> LUMEN
                        </Link>
                        <p className="text-[13px] text-text/40 leading-relaxed mb-7 max-w-[220px]">
                            Future-forward footwear for the modern explorer. Premium materials, engineered performance.
                        </p>
                        <div className="flex items-center gap-4">
                            {socials.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="text-text/30 hover:text-primary transition-colors duration-300"
                                >
                                    <Icon size={17} strokeWidth={1.5} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Link columns */}
                    {cols.map((col) => (
                        <motion.div key={col.title} variants={itemVariants}>
                            <h3 className="text-[13px] font-semibold tracking-wider text-text/80 uppercase mb-5">
                                {col.title}
                            </h3>
                            <ul className="space-y-3.5">
                                {col.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-[13px] text-text/40 hover:text-primary transition-colors duration-300"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}

                </motion.div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/[0.05]">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[11px] text-text/30 tracking-wider">
                        ©2026 LUMEN INC. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex items-center gap-6">
                        {['Privacy Policy', 'Terms of Service', 'Cookies'].map((link) => (
                            <a key={link} href="#" className="text-[11px] text-text/30 hover:text-text/60 transition-colors duration-200">
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
