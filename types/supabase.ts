// ============================================================
// Supabase Database Types — matches supabase/schema.sql
// Regenerate with: npx supabase gen types typescript --local
// ============================================================

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type ReviewStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'customer' | 'admin';

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    full_name: string | null;
                    avatar_url: string | null;
                    phone: string | null;
                    role: UserRole;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    full_name?: string | null;
                    avatar_url?: string | null;
                    phone?: string | null;
                    role?: UserRole;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    full_name?: string | null;
                    avatar_url?: string | null;
                    phone?: string | null;
                    role?: UserRole;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [];
            };
            products: {
                Row: {
                    id: number;
                    slug: string;
                    name: string;
                    price: number;
                    category: string;
                    brand: string;
                    is_new: boolean;
                    is_best_seller: boolean;
                    description: string;
                    short_description: string;
                    images: string[];
                    sizes: string[];
                    features: string[];
                    rating: number;
                    review_count: number;
                    search_vector: unknown | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: number;
                    slug: string;
                    name: string;
                    price: number;
                    category?: string;
                    brand?: string;
                    is_new?: boolean;
                    is_best_seller?: boolean;
                    description?: string;
                    short_description?: string;
                    images?: string[];
                    sizes?: string[];
                    features?: string[];
                    rating?: number;
                    review_count?: number;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: number;
                    slug?: string;
                    name?: string;
                    price?: number;
                    category?: string;
                    brand?: string;
                    is_new?: boolean;
                    is_best_seller?: boolean;
                    description?: string;
                    short_description?: string;
                    images?: string[];
                    sizes?: string[];
                    features?: string[];
                    rating?: number;
                    review_count?: number;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [];
            };
            product_variants: {
                Row: {
                    id: number;
                    product_id: number;
                    size: string;
                    color_id: string;
                    color_name: string;
                    color_hex: string;
                    stock: number;
                    sku: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: number;
                    product_id: number;
                    size: string;
                    color_id?: string;
                    color_name?: string;
                    color_hex?: string;
                    stock?: number;
                    sku?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: number;
                    product_id?: number;
                    size?: string;
                    color_id?: string;
                    color_name?: string;
                    color_hex?: string;
                    stock?: number;
                    sku?: string | null;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "product_variants_product_id_fkey";
                        columns: ["product_id"];
                        isOneToOne: false;
                        referencedRelation: "products";
                        referencedColumns: ["id"];
                    }
                ];
            };
            addresses: {
                Row: {
                    id: string;
                    user_id: string;
                    full_name: string;
                    line1: string;
                    line2: string | null;
                    city: string;
                    state: string;
                    postal_code: string;
                    country: string;
                    phone: string | null;
                    is_default: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    full_name: string;
                    line1: string;
                    line2?: string | null;
                    city: string;
                    state: string;
                    postal_code: string;
                    country?: string;
                    phone?: string | null;
                    is_default?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    full_name?: string;
                    line1?: string;
                    line2?: string | null;
                    city?: string;
                    state?: string;
                    postal_code?: string;
                    country?: string;
                    phone?: string | null;
                    is_default?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [];
            };
            orders: {
                Row: {
                    id: string;
                    user_id: string;
                    status: OrderStatus;
                    subtotal: number;
                    shipping_cost: number;
                    tax: number;
                    discount: number;
                    total: number;
                    currency: string;
                    stripe_payment_intent_id: string | null;
                    shipping_address: Json | null;
                    notes: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    status?: OrderStatus;
                    subtotal: number;
                    shipping_cost?: number;
                    tax?: number;
                    discount?: number;
                    total: number;
                    currency?: string;
                    stripe_payment_intent_id?: string | null;
                    shipping_address?: Json | null;
                    notes?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    status?: OrderStatus;
                    subtotal?: number;
                    shipping_cost?: number;
                    tax?: number;
                    discount?: number;
                    total?: number;
                    currency?: string;
                    stripe_payment_intent_id?: string | null;
                    shipping_address?: Json | null;
                    notes?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [];
            };
            order_items: {
                Row: {
                    id: string;
                    order_id: string;
                    product_id: number;
                    variant_id: number | null;
                    name: string;
                    price: number;
                    size: string;
                    quantity: number;
                    image_url: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    order_id: string;
                    product_id: number;
                    variant_id?: number | null;
                    name: string;
                    price: number;
                    size: string;
                    quantity?: number;
                    image_url?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    order_id?: string;
                    product_id?: number;
                    variant_id?: number | null;
                    name?: string;
                    price?: number;
                    size?: string;
                    quantity?: number;
                    image_url?: string | null;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "order_items_order_id_fkey";
                        columns: ["order_id"];
                        isOneToOne: false;
                        referencedRelation: "orders";
                        referencedColumns: ["id"];
                    },
                    {
                        foreignKeyName: "order_items_product_id_fkey";
                        columns: ["product_id"];
                        isOneToOne: false;
                        referencedRelation: "products";
                        referencedColumns: ["id"];
                    }
                ];
            };
            wishlists: {
                Row: {
                    id: string;
                    user_id: string;
                    product_id: number;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    product_id: number;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    product_id?: number;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "wishlists_product_id_fkey";
                        columns: ["product_id"];
                        isOneToOne: false;
                        referencedRelation: "products";
                        referencedColumns: ["id"];
                    }
                ];
            };
            reviews: {
                Row: {
                    id: string;
                    user_id: string;
                    product_id: number;
                    rating: number;
                    comment: string | null;
                    status: ReviewStatus;
                    is_verified: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    product_id: number;
                    rating: number;
                    comment?: string | null;
                    status?: ReviewStatus;
                    is_verified?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    product_id?: number;
                    rating?: number;
                    comment?: string | null;
                    status?: ReviewStatus;
                    is_verified?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "reviews_product_id_fkey";
                        columns: ["product_id"];
                        isOneToOne: false;
                        referencedRelation: "products";
                        referencedColumns: ["id"];
                    }
                ];
            };
            cart_items: {
                Row: {
                    id: string;
                    user_id: string;
                    product_id: number;
                    variant_id: number | null;
                    size: string;
                    quantity: number;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    product_id: number;
                    variant_id?: number | null;
                    size: string;
                    quantity?: number;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    product_id?: number;
                    variant_id?: number | null;
                    size?: string;
                    quantity?: number;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "cart_items_product_id_fkey";
                        columns: ["product_id"];
                        isOneToOne: false;
                        referencedRelation: "products";
                        referencedColumns: ["id"];
                    }
                ];
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            decrement_stock: {
                Args: { p_order_id: string };
                Returns: void;
            };
            can_review: {
                Args: { p_user_id: string; p_product_id: number };
                Returns: boolean;
            };
        };
        Enums: {
            order_status: OrderStatus;
            review_status: ReviewStatus;
            user_role: UserRole;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
}
