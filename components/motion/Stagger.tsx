"use client";

import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type Variants, type HTMLMotionProps } from 'framer-motion';
import { EASING, DURATION, REDUCED_MOTION_TRANSITION } from '@/lib/motion';

export interface StaggerContainerProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    staggerDelay?: number;
    initialDelay?: number;
    once?: boolean;
    margin?: string;
    as?: 'div' | 'ul' | 'ol' | 'section';
}

export function StaggerContainer({
    children,
    staggerDelay = 0.08,
    initialDelay = 0,
    once = true,
    margin = '-50px',
    className,
    as = 'div',
    ...props
}: StaggerContainerProps) {
    const shouldReduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, margin: margin as any });

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: shouldReduceMotion
                ? REDUCED_MOTION_TRANSITION
                : {
                    staggerChildren: staggerDelay,
                    delayChildren: initialDelay,
                },
        },
    };

    const MotionComponent = (motion as any)[as] || motion.div;

    return (
        <MotionComponent
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

export interface StaggerItemProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    yOffset?: number;
    duration?: number;
    as?: 'div' | 'li' | 'article';
}

export function StaggerItem({
    children,
    yOffset = 24,
    duration = DURATION.moderate,
    className,
    as = 'div',
    ...props
}: StaggerItemProps) {
    const shouldReduceMotion = useReducedMotion();

    const itemVariants: Variants = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : yOffset,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: shouldReduceMotion
                ? REDUCED_MOTION_TRANSITION
                : {
                    duration,
                    ease: EASING.apple,
                },
        },
    };

    const MotionComponent = (motion as any)[as] || motion.div;

    return (
        <MotionComponent
            variants={itemVariants}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

export default StaggerContainer;
