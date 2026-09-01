"use client";

import { useRef, type ReactNode, type RefObject } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

export interface ParallaxProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    speed?: number; // Speed multiplier (default: 30)
    direction?: 'vertical' | 'horizontal';
    targetRef?: RefObject<HTMLElement | null>;
    as?: 'div' | 'section' | 'span';
}

export function Parallax({
    children,
    speed = 30,
    direction = 'vertical',
    targetRef,
    className,
    as = 'div',
    ...props
}: ParallaxProps) {
    const shouldReduceMotion = useReducedMotion();
    const fallbackRef = useRef<HTMLDivElement>(null);
    const containerRef = targetRef || fallbackRef;

    const { scrollYProgress } = useScroll({
        target: containerRef as RefObject<HTMLElement>,
        offset: ['start end', 'end start'],
    });

    const transformValue = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [0, 0] : [-speed, speed]
    );

    const MotionComponent = (motion as any)[as] || motion.div;

    const style = direction === 'vertical' ? { y: transformValue } : { x: transformValue };

    return (
        <MotionComponent
            ref={targetRef ? undefined : fallbackRef}
            style={shouldReduceMotion ? undefined : style}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

export default Parallax;
