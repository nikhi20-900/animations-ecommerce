import { Suspense } from 'react';
import AuthForm from '@/components/auth/AuthForm';

export const metadata = {
    title: 'Create Account | LUMEN',
    description: 'Create your LUMEN account and start shopping.',
};

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-6 py-24">
            {/* Ambient background glow */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px]" />
            </div>

            <Suspense fallback={<div className="w-full max-w-md h-[500px] animate-pulse bg-surface rounded-2xl" />}>
                <AuthForm mode="register" />
            </Suspense>
        </div>
    );
}
