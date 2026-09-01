"use client";

import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TRANSITIONS } from '@/lib/motion';

export interface IconButtonProps extends HTMLMotionProps<'button'> {
    children: ReactNode;
    variant?: 'ghost' | 'glass' | 'surface' | 'primary';
    size?: 'sm' | 'md' | 'lg';
    badge?: ReactNode;
    'aria-label': string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({
    children,
    variant = 'ghost',
    size = 'md',
    badge,
    className,
    disabled,
    ...props
}, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center rounded-full transition-colors focus-ring select-none cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

    const sizeStyles = {
        sm: "w-8 h-8 text-xs",
        md: "w-9 h-9 text-sm",
        lg: "w-11 h-11 text-base",
    };

    const variantStyles = {
        ghost: "text-text/70 hover:text-text hover:bg-white/[0.06]",
        glass: "bg-white/[0.03] text-text/80 hover:text-text hover:bg-white/[0.08] border border-white/[0.06] backdrop-blur-sm",
        surface: "bg-surface text-text/80 hover:text-text hover:bg-surface-2 border border-border",
        primary: "bg-primary text-background hover:bg-primary/90 font-medium",
    };

    return (
        <motion.button
            ref={ref}
            whileTap={disabled ? undefined : { scale: 0.92 }}
            transition={TRANSITIONS.fast}
            className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
            disabled={disabled}
            {...props}
        >
            {children}
            {badge && (
                <span className="absolute -top-0.5 -right-0.5 pointer-events-none">
                    {badge}
                </span>
            )}
        </motion.button>
    );
});

IconButton.displayName = 'IconButton';
export default IconButton;
