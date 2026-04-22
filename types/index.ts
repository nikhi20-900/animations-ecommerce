// ============================================================
// App-level types used across the frontend
// Maps Supabase row types to cleaner app interfaces
// ============================================================

import type { Database, OrderStatus, ReviewStatus, UserRole } from './supabase';

// Re-export DB types for convenience
export type { OrderStatus, ReviewStatus, UserRole };
export type { Database };

// ── Row shortcuts ──
export type DbProduct = Database['public']['Tables']['products']['Row'];
export type DbProfile = Database['public']['Tables']['profiles']['Row'];
export type DbOrder = Database['public']['Tables']['orders']['Row'];
export type DbOrderItem = Database['public']['Tables']['order_items']['Row'];
export type DbAddress = Database['public']['Tables']['addresses']['Row'];
export type DbWishlist = Database['public']['Tables']['wishlists']['Row'];
export type DbReview = Database['public']['Tables']['reviews']['Row'];
export type DbCartItem = Database['public']['Tables']['cart_items']['Row'];
export type DbProductVariant = Database['public']['Tables']['product_variants']['Row'];

// ── Frontend Product (enriched with variants) ──
export interface Product {
    id: number;
    slug: string;
    name: string;
    price: number;
    category: string;
    brand: string;
    isNew: boolean;
    isBestSeller: boolean;
    description: string;
    shortDescription: string;
    images: string[];
    sizes: string[];
    features: string[];
    rating: number;
    reviewCount: number;
    colorways: Colorway[];
    stock: number; // total stock across variants
    createdAt: string;
}

export interface Colorway {
    id: string;
    name: string;
    color: string;
}

// ── Cart ──
export interface CartItem {
    product: Product;
    size: string;
    quantity: number;
}

// ── Order with items ──
export interface OrderWithItems extends DbOrder {
    items: (DbOrderItem & {
        product?: DbProduct;
    })[];
}

// ── Profile ──
export interface Profile {
    id: string;
    fullName: string | null;
    avatarUrl: string | null;
    phone: string | null;
    role: UserRole;
    createdAt: string;
}

// ── Address ──
export interface Address {
    id: string;
    userId: string;
    fullName: string;
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string | null;
    isDefault: boolean;
}

// ── Review ──
export interface Review {
    id: string;
    userId: string;
    productId: number;
    rating: number;
    comment: string | null;
    status: ReviewStatus;
    isVerified: boolean;
    createdAt: string;
    profile?: {
        fullName: string | null;
        avatarUrl: string | null;
    };
}

// ── API response helpers ──
export interface ApiResponse<T> {
    data: T | null;
    error: string | null;
}

export interface PaginatedResponse<T> {
    data: T[];
    count: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

// ── Product filters ──
export interface ProductFilters {
    q?: string;
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    size?: string;
    sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'popular';
    page?: number;
    pageSize?: number;
}

// ── Shipping address for checkout ──
export interface ShippingAddress {
    fullName: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone?: string;
}

// ── Helper to convert DB product → frontend Product ──
export function mapDbProduct(row: DbProduct, variants?: DbProductVariant[]): Product {
    const colorways: Colorway[] = variants
        ? [...new Map(variants.map(v => [v.color_id, { id: v.color_id, name: v.color_name, color: v.color_hex }])).values()]
        : [];

    const totalStock = variants
        ? variants.reduce((sum, v) => sum + v.stock, 0)
        : 0;

    return {
        id: row.id,
        slug: row.slug,
        name: row.name,
        price: row.price,
        category: row.category,
        brand: row.brand,
        isNew: row.is_new,
        isBestSeller: row.is_best_seller,
        description: row.description,
        shortDescription: row.short_description,
        images: row.images,
        sizes: row.sizes,
        features: row.features,
        rating: row.rating,
        reviewCount: row.review_count,
        colorways,
        stock: totalStock,
        createdAt: row.created_at,
    };
}
