import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/supabase';

type VariantInsert = Database['public']['Tables']['product_variants']['Insert'];

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET /api/products/[id] — Get single product with variants
export async function GET(_request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: 'Supabase service is unconfigured in development.' }, { status: 503 });
        }

        const { data, error } = await supabase
            .from('products')
            .select('*, product_variants(*)')
            .eq('id', Number(id))
            .single();

        if (error || !data) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json({ data });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// PUT /api/products/[id] — Update product (admin only)
export async function PUT(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: 'Supabase service is unconfigured in development.' }, { status: 503 });
        }

        // Verify admin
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

        // Update product
        const { data: product, error: productError } = await supabase
            .from('products')
            .update(productData)
            .eq('id', Number(id))
            .select()
            .single();

        if (productError) {
            return NextResponse.json({ error: productError.message }, { status: 400 });
        }

        // Update variants if provided
        if (variants && Array.isArray(variants)) {
            // Delete existing variants and replace
            await supabase.from('product_variants').delete().eq('product_id', Number(id));

            if (variants.length > 0) {
                const variantRows: VariantInsert[] = variants.map((v: Record<string, unknown>) => ({
                    ...v,
                    product_id: Number(id),
                    size: v.size as string,
                }));

                await supabase.from('product_variants').insert(variantRows);
            }
        }

        return NextResponse.json({ data: product });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// DELETE /api/products/[id] — Delete product (admin only)
export async function DELETE(_request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: 'Supabase service is unconfigured in development.' }, { status: 503 });
        }

        // Verify admin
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

        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', Number(id));

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
