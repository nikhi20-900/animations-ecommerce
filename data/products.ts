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
        slug: "nike-air-zoom-pegasus",
        name: "Nike Air Zoom Pegasus",
        price: 11495,
        category: "Running",
        isNew: true,
        isBestSeller: true,
        description:
            "The perfect shoe for every run. The Nike Air Zoom Pegasus brings you the same responsiveness and support you love, with a secure fit and a high-quality breathable mesh upper.",
        shortDescription: "Flagship performance runner with responsive cushioning.",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
        stock: 45,
        rating: 4.9,
        reviewCount: 128,
        colorways: [
            { id: "red", name: "University Red", color: "#DC2626" },
            { id: "white", name: "Summit White", color: "#E8E4DC" },
            { id: "black", name: "Core Black", color: "#1a1a1a" },
        ],
        features: [
            "Zoom Air unit",
            "Breathable mesh upper",
            "Responsive foam midsole",
            "Lightweight design",
        ],
    },
    {
        id: 2,
        slug: "adidas-ultraboost-22",
        name: "Adidas Ultraboost 22",
        price: 16999,
        category: "Running",
        isNew: false,
        isBestSeller: true,
        description:
            "Experience incredible energy return in these Adidas Ultraboost running shoes. Featuring a flexible Primeknit upper and a responsive Boost midsole for an energized ride.",
        shortDescription: "Premium running shoe with Boost cushioning.",
        images: [
            "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 32,
        rating: 4.8,
        reviewCount: 256,
        colorways: [
            { id: "blue", name: "Core Blue", color: "#1D4ED8" },
            { id: "black", name: "Core Black", color: "#1a1a1a" },
        ],
        features: [
            "Boost midsole",
            "Primeknit upper",
            "Continental Rubber outsole",
            "Energy return",
        ],
    },
    {
        id: 3,
        slug: "puma-rs-x3",
        name: "Puma RS-X3",
        price: 8999,
        category: "Casual",
        isNew: true,
        isBestSeller: false,
        description:
            "X marks extreme. Exaggerated. Remixed. The RS-X3 takes the signature RS design to a new level. We've stripped down the silhouette and built it back up with stronger material mixes.",
        shortDescription: "Bold and exaggerated casual sneaker.",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 15,
        rating: 4.7,
        reviewCount: 89,
        colorways: [
            { id: "multi", name: "Multicolor", color: "#8B5CF6" },
            { id: "black", name: "Phantom Black", color: "#5A6170" },
        ],
        features: [
            "Running System technology",
            "Mesh and suede upper",
            "Chunky midsole",
            "Bold color blocking",
        ],
    },
    {
        id: 4,
        slug: "nike-air-force-1",
        name: "Nike Air Force 1",
        price: 8495,
        category: "Casual",
        isNew: false,
        isBestSeller: true,
        description:
            "The radiance lives on in the Nike Air Force 1, the b-ball icon that puts a fresh spin on what you know best: crisp leather, bold colors and the perfect amount of flash to make you shine.",
        shortDescription: "Classic basketball-inspired casual shoe.",
        images: [
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
        stock: 120,
        rating: 4.9,
        reviewCount: 845,
        colorways: [
            { id: "black", name: "Triple Black", color: "#0a0a0a" },
            { id: "white", name: "Triple White", color: "#ffffff" },
        ],
        features: [
            "Crisp leather upper",
            "Nike Air cushioning",
            "Padded collar",
            "Classic silhouette",
        ],
    },
    {
        id: 5,
        slug: "adidas-nmd-r1",
        name: "Adidas NMD_R1",
        price: 12999,
        category: "Casual",
        isNew: true,
        isBestSeller: false,
        description:
            "Pack your bag, lace up and get going. City adventures beckon in these NMD_R1 shoes. An update to an acclaimed '80s runner from the adidas archive.",
        shortDescription: "Modern everyday sneaker with retro running style.",
        images: [
            "/products/adidas_nmd_r1.png",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 40,
        rating: 4.6,
        reviewCount: 112,
        colorways: [
            { id: "grey", name: "Solid Grey", color: "#5A6170" },
        ],
        features: [
            "Boost midsole with EVA plugs",
            "Knit upper",
            "Sock-like fit",
            "Iconic design",
        ],
    },
    {
        id: 6,
        slug: "puma-deviate-nitro",
        name: "Puma Deviate Nitro",
        price: 14999,
        category: "Running",
        isNew: false,
        isBestSeller: false,
        description:
            "Max performance for any distance. The Deviate Nitro features a carbon composite INNOPLATE for maximum energy transfer and our advanced NITRO foam for supreme cushioning.",
        shortDescription: "High-performance running shoe with carbon plate.",
        images: [
            "/products/puma_deviate_nitro.png",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"],
        stock: 25,
        rating: 4.8,
        reviewCount: 65,
        colorways: [
            { id: "green", name: "Lime Green", color: "#84CC16" },
        ],
        features: [
            "NITRO foam cushioning",
            "INNOPLATE carbon composite",
            "PUMAGRIP rubber outsole",
            "Breathable engineered mesh",
        ],
    },
    {
        id: 7,
        slug: "nike-react-infinity",
        name: "Nike React Infinity",
        price: 13995,
        category: "Running",
        isNew: false,
        isBestSeller: false,
        description:
            "Keep running with the Nike React Infinity Run Flyknit. Designed to help reduce injury and keep you on the run, more foam and improved upper details provide a secure and cushioned feel.",
        shortDescription: "Cushioned running shoe designed to keep you running.",
        images: [
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
        ],
        sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
        stock: 55,
        rating: 4.7,
        reviewCount: 154,
        colorways: [
            { id: "black", name: "Core Black", color: "#1a1a1a" },
        ],
        features: [
            "React foam technology",
            "Flyknit upper",
            "Wider shape for stability",
            "High foam stack",
        ],
    },
    {
        id: 8,
        slug: "adidas-forum-low",
        name: "Adidas Forum Low",
        price: 8999,
        category: "Casual",
        isNew: true,
        isBestSeller: false,
        description:
            "More than just a shoe, it's a statement. The adidas Forum hit the scene in '84 and gained major love on both the hardwood and in the music biz.",
        shortDescription: "Classic lifestyle sneaker with retro basketball vibes.",
        images: [
            "/products/adidas_forum_low.png",
        ],
        sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
        stock: 60,
        rating: 4.8,
        reviewCount: 210,
        colorways: [
            { id: "white", name: "Cloud White", color: "#ffffff" },
        ],
        features: [
            "Leather upper",
            "Ankle strap",
            "Rubber cupsole",
            "Heritage design",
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
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(price);
}

export function getNewArrivals(): Product[] {
    return products.filter((p) => p.isNew);
}

export function getBestSellers(): Product[] {
    return products.filter((p) => p.isBestSeller);
}
