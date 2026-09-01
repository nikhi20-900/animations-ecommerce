"use client";

import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useInView, type Variants, type HTMLMotionProps } from 'framer-motion';
import { EASING, DURATION, REDUCED_MOTION_TRANSITION } from '@/lib/motion';

export interface FadeInProps extends Omit<HTMLMotionProps<'div'>, 'direction'> {
    children: ReactNode;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
    distance?: number;
    delay?: number;
    duration?: number;
    once?: boolean;
    margin?: string;
    as?: 'div' | 'span' | 'section' | 'article' | 'p' | 'h1' | 'h2' | 'h3';
}

export function FadeIn({
    children,
    direction = 'up',
    distance = 24,
    delay = 0,
    duration = DURATION.moderate,
    once = true,
    margin = '-40px',
    className,
    as = 'div',
    ...props
}: FadeInProps) {
    const shouldReduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, margin: margin as any });

    const getInitialOffset = () => {
        if (shouldReduceMotion || direction === 'none') {
            return { x: 0, y: 0 };
        }
        switch (direction) {
            case 'up':
                return { x: 0, y: distance };
            case 'down':
                return { x: 0, y: -distance };
            case 'left':
                return { x: distance, y: 0 };
            case 'right':
                return { x: -distance, y: 0 };
            default:
                return { x: 0, y: 0 };
        }
    };

    const offset = getInitialOffset();

    const variants: Variants = {
        hidden: {
            opacity: 0,
            x: offset.x,
            y: offset.y,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: shouldReduceMotion
                ? REDUCED_MOTION_TRANSITION
                : {
                    duration,
                    delay,
                    ease: EASING.apple,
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

export default FadeIn;
