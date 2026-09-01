import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET /api/orders/[id] — Get order detail with items
export async function GET(_request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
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

        const { data, error } = await supabase
            .from('orders')
            .select('*, order_items(*, products(id, name, slug, images, price))')
            .eq('id', id)
            .single();

        if (error || !data) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        // Verify ownership (unless admin)
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();

        if (data.user_id !== user.id && profile?.role !== 'admin') {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        return NextResponse.json({ data });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
