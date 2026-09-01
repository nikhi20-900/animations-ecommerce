import { createServerClient } from '@supabase/ssr';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import type { Database } from '@/types/supabase';

/**
 * Checks whether Supabase environment variables are provided.
 *
 * NOTE FOR DEVELOPMENT:
 * Supabase is intentionally optional during the current LUMEN UI/UX & motion development phase.
 * When environment variables are missing, these helpers return null so Server Components and
 * API handlers do not crash during development.
 * Supplying real Supabase credentials in .env.local will restore full functionality automatically.
 */
export const isSupabaseConfigured = (): boolean => {
    return Boolean(
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
};

// Server-side Supabase client for Server Components + Route Handlers
// Respects RLS — operations run as the authenticated user
export async function createClient() {
    if (!isSupabaseConfigured()) {
        return null;
    }

    const cookieStore = await cookies();

    return createServerClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookieStore.set(name, value, options)
                        );
                    } catch {
                        // setAll is called from Server Components where cookies are read-only.
                        // This can safely be ignored if middleware is refreshing sessions.
                    }
                },
            },
        }
    );
}

// Admin Supabase client — bypasses RLS
// ONLY use in webhooks and admin-verified API routes
export function createAdminClient() {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
        return null;
    }

    return createSupabaseClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        }
    );
}
