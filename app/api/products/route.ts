import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { ProductFilters } from '@/types';
import type { Database } from '@/types/supabase';

type VariantInsert = Database['public']['Tables']['product_variants']['Insert'];

// GET /api/products — List products with filters, search, pagination
export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ data: [], count: 0, page: 1, pageSize: 12, totalPages: 0 });
        }
        const { searchParams } = new URL(request.url);

        const filters: ProductFilters = {
            q: searchParams.get('q') || undefined,
            category: searchParams.get('category') || undefined,
            brand: searchParams.get('brand') || undefined,
            minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
            maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
            size: searchParams.get('size') || undefined,
            sortBy: (searchParams.get('sortBy') as ProductFilters['sortBy']) || undefined,
            page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
            pageSize: searchParams.get('pageSize') ? Number(searchParams.get('pageSize')) : 12,
        };

        const page = filters.page || 1;
        const pageSize = filters.pageSize || 12;
        const from = (page - 1) * pageSize;
        const to = from + pageSize - 1;

        // Build query
        let query = supabase
            .from('products')
            .select('*, product_variants(*)', { count: 'exact' });

        // Full-text search
        if (filters.q) {
            query = query.textSearch('search_vector', filters.q, {
                type: 'websearch',
                config: 'english',
            });
        }

        // Category filter
        if (filters.category && filters.category !== 'All') {
            query = query.eq('category', filters.category);
        }

        // Brand filter
        if (filters.brand) {
            query = query.eq('brand', filters.brand);
        }

        // Price range filter
        if (filters.minPrice !== undefined) {
            query = query.gte('price', filters.minPrice);
        }
        if (filters.maxPrice !== undefined) {
            query = query.lte('price', filters.maxPrice);
        }

        // Sorting
        switch (filters.sortBy) {
            case 'price_asc':
                query = query.order('price', { ascending: true });
                break;
            case 'price_desc':
                query = query.order('price', { ascending: false });
                break;
            case 'newest':
                query = query.order('created_at', { ascending: false });
                break;
            case 'rating':
                query = query.order('rating', { ascending: false });
                break;
            case 'popular':
                query = query.order('review_count', { ascending: false });
                break;
            default:
                query = query.order('created_at', { ascending: false });
        }

        // Pagination
        query = query.range(from, to);

        const { data, error, count } = await query;

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        // If size filter, filter products that have variants matching the size
        let filteredData = data || [];
        if (filters.size) {
            filteredData = filteredData.filter((product: Record<string, unknown>) => {
                const variants = product.product_variants as Array<{ size: string }>;
                return variants?.some((v) => v.size === filters.size);
            });
        }

        return NextResponse.json({
            data: filteredData,
            count: count || 0,
            page,
            pageSize,
            totalPages: Math.ceil((count || 0) / pageSize),
        });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// POST /api/products — Create product (admin only)
export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: 'Supabase service is unconfigured in development.' }, { status: 503 });
        }

        // Verify auth + admin role
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();

        if (!profile || profile.role !== 'admin') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const body = await request.json();
        const { variants, ...productData } = body;

        // Insert product
        const { data: product, error: productError } = await supabase
            .from('products')
            .insert(productData)
            .select()
            .single();

        if (productError) {
            return NextResponse.json({ error: productError.message }, { status: 400 });
        }

        // Insert variants if provided
        if (variants && Array.isArray(variants) && variants.length > 0) {
            const variantRows: VariantInsert[] = variants.map((v: Record<string, unknown>) => ({
                ...v,
                product_id: product.id,
                size: v.size as string,
            }));

            const { error: variantsError } = await supabase
                .from('product_variants')
                .insert(variantRows);

            if (variantsError) {
                return NextResponse.json(
                    { error: `Product created but variants failed: ${variantsError.message}` },
                    { status: 207 }
                );
            }
        }

        return NextResponse.json({ data: product }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
