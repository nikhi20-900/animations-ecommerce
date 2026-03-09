"use client";

export function ProductCardSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="aspect-[4/5] bg-surface rounded-2xl mb-4" />
            <div className="flex items-center justify-between px-1">
                <div className="space-y-2 flex-1">
                    <div className="h-3 bg-surface rounded w-16" />
                    <div className="h-4 bg-surface rounded w-3/4" />
                </div>
                <div className="h-4 bg-surface rounded w-12" />
            </div>
        </div>
    );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {Array.from({ length: count }).map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    );
}

export function ProductDetailSkeleton() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 animate-pulse">
            <div className="aspect-[4/5] bg-surface rounded-3xl" />
            <div className="space-y-6">
                <div className="h-3 bg-surface rounded w-20" />
                <div className="h-10 bg-surface rounded w-3/4" />
                <div className="h-8 bg-surface rounded w-20" />
                <div className="space-y-2">
                    <div className="h-4 bg-surface rounded w-full" />
                    <div className="h-4 bg-surface rounded w-5/6" />
                </div>
                <div className="grid grid-cols-5 gap-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="h-12 bg-surface rounded-lg" />
                    ))}
                </div>
                <div className="h-14 bg-surface rounded-xl" />
            </div>
        </div>
    );
}

export function CartItemSkeleton() {
    return (
        <div className="flex gap-4 p-4 rounded-xl border border-border bg-background animate-pulse">
            <div className="w-24 h-24 rounded-lg bg-surface" />
            <div className="flex-1 space-y-3">
                <div className="h-4 bg-surface rounded w-3/4" />
                <div className="h-3 bg-surface rounded w-16" />
                <div className="h-8 bg-surface rounded w-24 mt-4" />
            </div>
        </div>
    );
}

export function Loader() {
    return (
        <div className="flex items-center justify-center py-24">
            <div className="relative w-12 h-12">
                <div className="absolute inset-0 border-2 border-primary/20 rounded-full" />
                <div className="absolute inset-0 border-2 border-transparent border-t-primary rounded-full animate-spin" />
            </div>
        </div>
    );
}
