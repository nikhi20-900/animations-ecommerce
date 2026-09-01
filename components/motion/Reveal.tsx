"use client";

import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type Variants, type HTMLMotionProps } from 'framer-motion';
import { EASING, DURATION, REDUCED_MOTION_TRANSITION } from '@/lib/motion';

export interface RevealProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    delay?: number;
    duration?: number;
    blur?: boolean;
    yOffset?: number;
    once?: boolean;
    margin?: string;
    as?: 'div' | 'span' | 'h1' | 'h2' | 'h3' | 'p';
}

export function Reveal({
    children,
    delay = 0,
    duration = DURATION.slow,
    blur = true,
    yOffset = 30,
    once = true,
    margin = '-60px',
    className,
    as = 'div',
    ...props
}: RevealProps) {
    const shouldReduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, margin: margin as any });

    const variants: Variants = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : yOffset,
            filter: shouldReduceMotion || !blur ? 'none' : 'blur(8px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: shouldReduceMotion
                ? REDUCED_MOTION_TRANSITION
                : {
                    duration,
                    delay,
                    ease: EASING.reveal,
                },
        },
    };

    const MotionComponent = (motion as any)[as] || motion.div;

    return (
        <MotionComponent
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

export default Reveal;
