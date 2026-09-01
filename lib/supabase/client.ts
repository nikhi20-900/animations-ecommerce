import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/supabase';

/**
 * Checks whether Supabase environment variables are provided.
 *
 * NOTE FOR DEVELOPMENT:
 * Supabase is intentionally optional during the current LUMEN UI/UX & motion development phase.
 * When environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)
 * are missing, this returns null so the frontend can run standalone without blocking UI development.
 * Adding real Supabase credentials to .env.local will automatically restore full auth & database functionality.
 */
export const isSupabaseConfigured = (): boolean => {
    return Boolean(
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
};

// Browser-side Supabase client for 'use client' components
export function createClient() {
    if (!isSupabaseConfigured()) {
        return null;
    }

    return createBrowserClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
}
