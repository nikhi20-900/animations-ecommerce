import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
    try {
        const supabase = await createClient();
        if (!supabase) return NextResponse.json({ data: null });
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });

        return NextResponse.json({ data: { ...data, email: user.email } });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const supabase = await createClient();
        if (!supabase) return NextResponse.json({ error: 'Supabase service is unconfigured in development.' }, { status: 503 });
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { full_name, phone, avatar_url } = await request.json();
        const { data, error } = await supabase
            .from('profiles')
            .update({ full_name, phone, avatar_url })
            .eq('id', user.id)
            .select()
            .single();

        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ data });
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
