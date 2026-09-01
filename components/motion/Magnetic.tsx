"use client";

import { useRef, useState, useEffect, type ReactNode, type MouseEvent } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { SPRING } from '@/lib/motion';

export interface MagneticProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    strength?: number; // Distance multiplier (default: 0.2)
    as?: 'div' | 'span';
}

export function Magnetic({
    children,
    strength = 0.2,
    className,
    as = 'div',
    ...props
}: MagneticProps) {
    const shouldReduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isTouch, setIsTouch] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsTouch(window.matchMedia('(hover: none)').matches || 'ontouchstart' in window);
        }
    }, []);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || isTouch || !ref.current) return;

        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();

        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const deltaX = (clientX - centerX) * strength;
        const deltaY = (clientY - centerY) * strength;

        setPosition({ x: deltaX, y: deltaY });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    const MotionComponent = (motion as any)[as] || motion.div;

    if (shouldReduceMotion || isTouch) {
        return <div className={className}>{children}</div>;
    }

    return (
        <MotionComponent
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={SPRING.magnetic}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

export default Magnetic;
