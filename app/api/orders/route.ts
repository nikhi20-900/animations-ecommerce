import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET /api/orders — Get user's orders
// POST /api/orders — Create a new order

export async function GET() {
    try {
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ data: [] });
        }

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Check if admin — admins see all orders
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();

        let query = supabase
            .from('orders')
            .select('*, order_items(*, products(id, name, slug, images, price))')
            .order('created_at', { ascending: false });

        // Non-admin users only see their own orders
        if (!profile || profile.role !== 'admin') {
            query = query.eq('user_id', user.id);
        }

        const { data, error } = await query;

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ data });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: 'Supabase service is unconfigured in development.' }, { status: 503 });
        }

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { items, shipping_address, notes } = body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'Order must have at least one item' }, { status: 400 });
        }

        // Calculate totals
        const subtotal = items.reduce(
            (sum: number, item: { price: number; quantity: number }) =>
                sum + item.price * item.quantity,
            0
        );
        const shipping_cost = subtotal >= 150000 ? 0 : 12000; // free shipping above ₹1500
        const tax = Math.round(subtotal * 0.18); // 18% GST
        const total = subtotal + shipping_cost + tax;

        // Create order
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert({
                user_id: user.id,
                subtotal,
                shipping_cost,
                tax,
                total,
                shipping_address,
                notes,
                status: 'pending',
            })
            .select()
            .single();

        if (orderError) {
            return NextResponse.json({ error: orderError.message }, { status: 500 });
        }

        // Create order items
        const orderItems = items.map(
            (item: {
                product_id: number;
                variant_id?: number;
                name: string;
                price: number;
                size: string;
                quantity: number;
                image_url?: string;
            }) => ({
                order_id: order.id,
                product_id: item.product_id,
                variant_id: item.variant_id || null,
                name: item.name,
                price: item.price,
                size: item.size,
                quantity: item.quantity,
                image_url: item.image_url || null,
            })
        );

        const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

        if (itemsError) {
            // Rollback: delete the order
            await supabase.from('orders').delete().eq('id', order.id);
            return NextResponse.json({ error: itemsError.message }, { status: 500 });
        }

        return NextResponse.json({ data: order }, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
