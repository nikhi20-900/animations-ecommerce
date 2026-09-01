import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Handles OAuth + magic link callbacks from Supabase Auth
export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url);
    const code = searchParams.get('code');
    const redirect = searchParams.get('redirect') || '/';

    if (code) {
        const supabase = await createClient();
        if (supabase) {
            const { error } = await supabase.auth.exchangeCodeForSession(code);

            if (!error) {
                // Successful auth — redirect to intended page
                return NextResponse.redirect(`${origin}${redirect}`);
            }
        }
    }

    // Auth failed — redirect to login with error
    return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}
