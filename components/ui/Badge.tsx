"use client";

import { type ReactNode, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'glass' | 'count';
    size?: 'sm' | 'md';
    pulse?: boolean;
    className?: string;
}

export function Badge({
    children,
    variant = 'default',
    size = 'md',
    pulse = false,
    className,
    ...props
}: BadgeProps) {
    const baseStyles = "inline-flex items-center gap-1.5 font-medium rounded-full transition-colors select-none";

    const sizeStyles = {
        sm: "text-[10px] px-2 py-0.5 tracking-wider uppercase",
        md: "text-xs px-2.5 py-1 tracking-wide",
    };

    const variantStyles = {
        default: "bg-surface-2 text-text/80 border border-border",
        primary: "bg-primary/15 text-primary border border-primary/30",
        secondary: "bg-secondary/15 text-secondary border border-secondary/30",
        outline: "bg-transparent text-text/70 border border-border hover:border-text/30",
        glass: "bg-white/[0.04] text-text/90 border border-white/[0.08] backdrop-blur-md",
        count: "bg-primary text-background font-bold text-[9px] h-4 min-w-4 px-1 rounded-full flex items-center justify-center leading-none",
    };

    return (
        <span
            className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
            {...props}
        >
            {pulse && (
                <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                </span>
            )}
            {children}
        </span>
    );
}

export default Badge;
