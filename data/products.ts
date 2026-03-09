export interface Product {
    id: number;
    slug: string;
    name: string;
    price: number;
    category: string;
    isNew: boolean;
    isBestSeller: boolean;
    description: string;
    shortDescription: string;
    images: string[];
    sizes: string[];
    stock: number;
    rating: number;
    reviewCount: number;
    colorways: {
        id: string;
        name: string;
        color: string;
    }[];
    features: string[];
}

export const products: Product[] = [
    {
        id: 1,
        slug: "lumen-x1-onyx",
        name: "LUMEN X1 — Onyx",
        price: 240,
        category: "Performance",
        isNew: true,
        isBestSeller: false,
        description:
            "Engineered for the elite. The LUMEN X1 features our proprietary aerogel-infused midsole mapping, providing unprecedented energy return with zero gravity feel. The adaptive FlyWeave upper molds to your kinetic state dynamically.",
        shortDescription: "Flagship performance runner with aerogel midsole.",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
        stock: 45,
        rating: 4.9,
        reviewCount: 128,
        colorways: [
            { id: "onyx", name: "Onyx Black", color: "#1a1a1a" },
            { id: "chalk", name: "Chalk White", color: "#E8E4DC" },
            { id: "volt", name: "Volt Orange", color: "#FF6A00" },
        ],
        features: [
            "Aerogel-infused midsole",
            "Adaptive FlyWeave upper",
            "Carbon plate propulsion",
            "4.0 oz featherweight",
        ],
    },
    {
        id: 2,
        slug: "lumen-arc-volt",
        name: "LUMEN ARC — Volt",
        price: 210,
        category: "Lifestyle",
        isNew: false,
        isBestSeller: false,
        description:
            "Where street meets performance. The LUMEN ARC combines bold aesthetics with responsive cushioning, making it versatile enough for your daily commute and weekend adventures.",
        shortDescription: "Versatile lifestyle sneaker with responsive cushioning.",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 32,
        rating: 4.7,
        reviewCount: 89,
        colorways: [
            { id: "volt", name: "Volt Orange", color: "#FF6A00" },
            { id: "onyx", name: "Onyx Black", color: "#1a1a1a" },
        ],
        features: [
            "Responsive cushioning",
            "Premium knit upper",
            "All-day comfort insole",
            "Reinforced heel counter",
        ],
    },
    {
        id: 3,
        slug: "lumen-vex-phantom",
        name: "LUMEN VEX — Phantom",
        price: 280,
        category: "Limited",
        isNew: true,
        isBestSeller: true,
        description:
            "Limited to 500 pairs worldwide. The LUMEN VEX Phantom edition features a hand-finished gradient upper with reflective detailing and a precision-tuned carbon-weave plate for explosive speed.",
        shortDescription: "Limited edition with reflective detailing and carbon plate.",
        images: [
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 8,
        rating: 4.9,
        reviewCount: 42,
        colorways: [
            { id: "phantom", name: "Phantom Grey", color: "#5A6170" },
        ],
        features: [
            "Hand-finished gradient upper",
            "3M reflective detailing",
            "Carbon-weave plate",
            "Limited to 500 pairs",
        ],
    },
    {
        id: 4,
        slug: "lumen-core-chalk",
        name: "LUMEN CORE — Chalk",
        price: 195,
        category: "Everyday",
        isNew: false,
        isBestSeller: true,
        description:
            "The essential daily driver. Clean lines, premium materials, and all-day comfort make the LUMEN CORE your go-to for every occasion. Minimalist design that pairs with anything.",
        shortDescription: "Essential everyday sneaker with minimalist design.",
        images: [
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
        stock: 67,
        rating: 4.8,
        reviewCount: 215,
        colorways: [
            { id: "chalk", name: "Chalk White", color: "#E8E4DC" },
            { id: "onyx", name: "Onyx Black", color: "#1a1a1a" },
            { id: "phantom", name: "Phantom Grey", color: "#5A6170" },
        ],
        features: [
            "Premium leather upper",
            "OrthoLite comfort insole",
            "Flex-groove outsole",
            "Breathable mesh lining",
        ],
    },
    {
        id: 5,
        slug: "lumen-x2-crimson",
        name: "LUMEN X2 — Crimson",
        price: 260,
        category: "Performance",
        isNew: true,
        isBestSeller: false,
        description:
            "The next evolution of speed. Building on the X1 platform, the X2 introduces our dual-density ZeroGrav midsole and a redesigned carbon plate geometry for even greater energy return and stability.",
        shortDescription: "Next-gen performance runner with dual-density ZeroGrav midsole.",
        images: [
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 22,
        rating: 4.8,
        reviewCount: 56,
        colorways: [
            { id: "crimson", name: "Crimson Red", color: "#DC2626" },
            { id: "onyx", name: "Onyx Black", color: "#1a1a1a" },
        ],
        features: [
            "Dual-density ZeroGrav midsole",
            "Redesigned carbon plate",
            "Engineered mesh upper",
            "Dynamic lacing system",
        ],
    },
    {
        id: 6,
        slug: "lumen-zero-glacier",
        name: "LUMEN ZERO — Glacier",
        price: 190,
        category: "Running",
        isNew: false,
        isBestSeller: false,
        description:
            "Pure running, refined. The LUMEN ZERO strips away the excess to deliver a barefoot-inspired ride with just enough cushioning. Ideal for tempo runs and race day.",
        shortDescription: "Minimalist racer with barefoot-inspired ride.",
        images: [
            "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
        stock: 41,
        rating: 4.6,
        reviewCount: 73,
        colorways: [
            { id: "glacier", name: "Glacier Blue", color: "#6BB8E0" },
            { id: "chalk", name: "Chalk White", color: "#E8E4DC" },
        ],
        features: [
            "Barefoot-inspired geometry",
            "Lightweight mono-mesh upper",
            "Minimal heel-to-toe drop",
            "Race-day ready",
        ],
    },
    {
        id: 7,
        slug: "lumen-core-stealth",
        name: "LUMEN CORE — Stealth",
        price: 200,
        category: "Everyday",
        isNew: false,
        isBestSeller: false,
        description:
            "Stealth mode activated. All-black everything with subtle tonal detailing. The same comfort and build quality as the CORE series, now in a murdered-out colorway.",
        shortDescription: "All-black everyday sneaker with tonal detailing.",
        images: [
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 55,
        rating: 4.7,
        reviewCount: 98,
        colorways: [
            { id: "stealth", name: "Stealth Black", color: "#0a0a0a" },
        ],
        features: [
            "Premium leather upper",
            "Tonal branding",
            "OrthoLite comfort insole",
            "Non-marking outsole",
        ],
    },
    {
        id: 8,
        slug: "lumen-flux-aurora",
        name: "LUMEN FLUX — Aurora",
        price: 230,
        category: "Lifestyle",
        isNew: true,
        isBestSeller: false,
        description:
            "Inspired by the northern lights. The LUMEN FLUX features a color-shifting iridescent upper that changes hue with every step. A statement piece for those who dare to stand out.",
        shortDescription: "Color-shifting iridescent lifestyle sneaker.",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
        stock: 18,
        rating: 4.8,
        reviewCount: 34,
        colorways: [
            { id: "aurora", name: "Aurora", color: "#8B5CF6" },
            { id: "chalk", name: "Chalk White", color: "#E8E4DC" },
        ],
        features: [
            "Iridescent color-shift upper",
            "Foam+ cushioning",
            "Glow-in-the-dark outsole detailing",
            "Limited colorway",
        ],
    },
];

// ── Helper functions ──

export function getProductById(id: number): Product | undefined {
    return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
    if (category === "All") return products;
    return products.filter((p) => p.category === category);
}

export function getAllCategories(): string[] {
    const cats = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(cats)];
}

export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
}

export function getNewArrivals(): Product[] {
    return products.filter((p) => p.isNew);
}

export function getBestSellers(): Product[] {
    return products.filter((p) => p.isBestSeller);
}
