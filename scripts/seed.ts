// ============================================================
// Seed Script — Migrates data/products.ts into Supabase
// Run: npx tsx scripts/seed.ts
// Requires: NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env.local
// ============================================================

import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { resolve } from 'path';

// Load .env.local
config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
    console.error('❌ Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
});

// Product data matching the existing data/products.ts
const products = [
    {
        slug: 'nike-air-zoom-pegasus',
        name: 'Nike Air Zoom Pegasus',
        price: 11495,
        category: 'Running',
        brand: 'Nike',
        is_new: true,
        is_best_seller: true,
        description: 'The perfect shoe for every run. The Nike Air Zoom Pegasus brings you the same responsiveness and support you love, with a secure fit and a high-quality breathable mesh upper.',
        short_description: 'Flagship performance runner with responsive cushioning.',
        images: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
        ],
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13'],
        features: ['Zoom Air unit', 'Breathable mesh upper', 'Responsive foam midsole', 'Lightweight design'],
        rating: 4.9,
        review_count: 128,
        colorways: [
            { id: 'red', name: 'University Red', color: '#DC2626' },
            { id: 'white', name: 'Summit White', color: '#E8E4DC' },
            { id: 'black', name: 'Core Black', color: '#1a1a1a' },
        ],
        stock_per_size: 7,
    },
    {
        slug: 'adidas-ultraboost-22',
        name: 'Adidas Ultraboost 22',
        price: 16999,
        category: 'Running',
        brand: 'Adidas',
        is_new: false,
        is_best_seller: true,
        description: 'Experience incredible energy return in these Adidas Ultraboost running shoes. Featuring a flexible Primeknit upper and a responsive Boost midsole for an energized ride.',
        short_description: 'Premium running shoe with Boost cushioning.',
        images: [
            'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop',
        ],
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        features: ['Boost midsole', 'Primeknit upper', 'Continental Rubber outsole', 'Energy return'],
        rating: 4.8,
        review_count: 256,
        colorways: [
            { id: 'blue', name: 'Core Blue', color: '#1D4ED8' },
            { id: 'black', name: 'Core Black', color: '#1a1a1a' },
        ],
        stock_per_size: 5,
    },
    {
        slug: 'puma-rs-x3',
        name: 'Puma RS-X3',
        price: 8999,
        category: 'Casual',
        brand: 'Puma',
        is_new: true,
        is_best_seller: false,
        description: "X marks extreme. Exaggerated. Remixed. The RS-X3 takes the signature RS design to a new level. We've stripped down the silhouette and built it back up with stronger material mixes.",
        short_description: 'Bold and exaggerated casual sneaker.',
        images: [
            'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
        ],
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        features: ['Running System technology', 'Mesh and suede upper', 'Chunky midsole', 'Bold color blocking'],
        rating: 4.7,
        review_count: 89,
        colorways: [
            { id: 'multi', name: 'Multicolor', color: '#8B5CF6' },
            { id: 'black', name: 'Phantom Black', color: '#5A6170' },
        ],
        stock_per_size: 3,
    },
    {
        slug: 'nike-air-force-1',
        name: 'Nike Air Force 1',
        price: 8495,
        category: 'Casual',
        brand: 'Nike',
        is_new: false,
        is_best_seller: true,
        description: 'The radiance lives on in the Nike Air Force 1, the b-ball icon that puts a fresh spin on what you know best: crisp leather, bold colors and the perfect amount of flash to make you shine.',
        short_description: 'Classic basketball-inspired casual shoe.',
        images: [
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
        ],
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13'],
        features: ['Crisp leather upper', 'Nike Air cushioning', 'Padded collar', 'Classic silhouette'],
        rating: 4.9,
        review_count: 845,
        colorways: [
            { id: 'black', name: 'Triple Black', color: '#0a0a0a' },
            { id: 'white', name: 'Triple White', color: '#ffffff' },
        ],
        stock_per_size: 17,
    },
    {
        slug: 'adidas-nmd-r1',
        name: 'Adidas NMD_R1',
        price: 12999,
        category: 'Casual',
        brand: 'Adidas',
        is_new: true,
        is_best_seller: false,
        description: "Pack your bag, lace up and get going. City adventures beckon in these NMD_R1 shoes. An update to an acclaimed '80s runner from the adidas archive.",
        short_description: 'Modern everyday sneaker with retro running style.',
        images: ['/products/adidas_nmd_r1.png'],
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        features: ['Boost midsole with EVA plugs', 'Knit upper', 'Sock-like fit', 'Iconic design'],
        rating: 4.6,
        review_count: 112,
        colorways: [
            { id: 'grey', name: 'Solid Grey', color: '#5A6170' },
        ],
        stock_per_size: 7,
    },
    {
        slug: 'puma-deviate-nitro',
        name: 'Puma Deviate Nitro',
        price: 14999,
        category: 'Running',
        brand: 'Puma',
        is_new: false,
        is_best_seller: false,
        description: 'Max performance for any distance. The Deviate Nitro features a carbon composite INNOPLATE for maximum energy transfer and our advanced NITRO foam for supreme cushioning.',
        short_description: 'High-performance running shoe with carbon plate.',
        images: ['/products/puma_deviate_nitro.png'],
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13'],
        features: ['NITRO foam cushioning', 'INNOPLATE carbon composite', 'PUMAGRIP rubber outsole', 'Breathable engineered mesh'],
        rating: 4.8,
        review_count: 65,
        colorways: [
            { id: 'green', name: 'Lime Green', color: '#84CC16' },
        ],
        stock_per_size: 4,
    },
    {
        slug: 'nike-react-infinity',
        name: 'Nike React Infinity',
        price: 13995,
        category: 'Running',
        brand: 'Nike',
        is_new: false,
        is_best_seller: false,
        description: 'Keep running with the Nike React Infinity Run Flyknit. Designed to help reduce injury and keep you on the run, more foam and improved upper details provide a secure and cushioned feel.',
        short_description: 'Cushioned running shoe designed to keep you running.',
        images: [
            'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
        ],
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        features: ['React foam technology', 'Flyknit upper', 'Wider shape for stability', 'High foam stack'],
        rating: 4.7,
        review_count: 154,
        colorways: [
            { id: 'black', name: 'Core Black', color: '#1a1a1a' },
        ],
        stock_per_size: 11,
    },
    {
        slug: 'adidas-forum-low',
        name: 'Adidas Forum Low',
        price: 8999,
        category: 'Casual',
        brand: 'Adidas',
        is_new: true,
        is_best_seller: false,
        description: "More than just a shoe, it's a statement. The adidas Forum hit the scene in '84 and gained major love on both the hardwood and in the music biz.",
        short_description: 'Classic lifestyle sneaker with retro basketball vibes.',
        images: ['/products/adidas_forum_low.png'],
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
        features: ['Leather upper', 'Ankle strap', 'Rubber cupsole', 'Heritage design'],
        rating: 4.8,
        review_count: 210,
        colorways: [
            { id: 'white', name: 'Cloud White', color: '#ffffff' },
        ],
        stock_per_size: 12,
    },
];

async function seed() {
    console.log('🌱 Starting seed...\n');

    for (const product of products) {
        const { colorways, stock_per_size, ...productData } = product;

        // Insert product
        const { data: insertedProduct, error: productError } = await supabase
            .from('products')
            .upsert(productData, { onConflict: 'slug' })
            .select('id')
            .single();

        if (productError) {
            console.error(`❌ Failed to insert ${productData.name}:`, productError.message);
            continue;
        }

        console.log(`✅ Product: ${productData.name} (id: ${insertedProduct.id})`);

        // Insert variants (size × colorway combinations)
        const variants = [];
        for (const colorway of colorways) {
            for (const size of productData.sizes) {
                variants.push({
                    product_id: insertedProduct.id,
                    size,
                    color_id: colorway.id,
                    color_name: colorway.name,
                    color_hex: colorway.color,
                    stock: stock_per_size,
                    sku: `${productData.slug}-${colorway.id}-${size.replace(/\s/g, '-').toLowerCase()}`,
                });
            }
        }

        // Delete existing variants for this product, then re-insert
        await supabase
            .from('product_variants')
            .delete()
            .eq('product_id', insertedProduct.id);

        const { error: variantsError } = await supabase
            .from('product_variants')
            .insert(variants);

        if (variantsError) {
            console.error(`  ⚠️  Failed to insert variants for ${productData.name}:`, variantsError.message);
        } else {
            console.log(`   → ${variants.length} variants created`);
        }
    }

    console.log('\n✨ Seed complete!');
}

seed().catch(console.error);
