import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { OrderStatus } from '@/types/supabase';

interface RouteParams {
    params: Promise<{ id: string }>;
}

// Valid status transitions
const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
    pending: ['paid', 'cancelled'],
    paid: ['processing', 'cancelled'],
    processing: ['shipped', 'cancelled'],
    shipped: ['delivered'],
    delivered: [],
    cancelled: [],
};

// PATCH /api/orders/[id]/status — Update order status (admin only)
export async function PATCH(request: NextRequest, { params }: RouteParams) {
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

        const { status: newStatus } = await request.json();

        if (!newStatus) {
            return NextResponse.json({ error: 'Status is required' }, { status: 400 });
        }

        // Get current order status
        const { data: order, error: fetchError } = await supabase
            .from('orders')
            .select('status')
            .eq('id', id)
            .single();

        if (fetchError || !order) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        const currentStatus = order.status as OrderStatus;
        const allowedTransitions = VALID_TRANSITIONS[currentStatus];

        if (!allowedTransitions?.includes(newStatus as OrderStatus)) {
            return NextResponse.json(
                {
                    error: `Cannot transition from "${currentStatus}" to "${newStatus}". Allowed: ${allowedTransitions?.join(', ') || 'none'}`,
                },
                { status: 400 }
            );
        }

        // Update status
        const { data: updatedOrder, error: updateError } = await supabase
            .from('orders')
            .update({ status: newStatus })
            .eq('id', id)
            .select()
            .single();

        if (updateError) {
            return NextResponse.json({ error: updateError.message }, { status: 500 });
        }

        return NextResponse.json({ data: updatedOrder });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
