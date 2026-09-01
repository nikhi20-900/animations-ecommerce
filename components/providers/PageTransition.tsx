"use client";

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { EASING, DURATION, REDUCED_MOTION_TRANSITION } from '@/lib/motion';

export default function PageTransition({ children }: { children: React.ReactNode }) {
    const shouldReduceMotion = useReducedMotion();

    const pageVariants: Variants = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
        },
        enter: {
            opacity: 1,
            y: 0,
            transition: shouldReduceMotion
                ? REDUCED_MOTION_TRANSITION
                : {
                    duration: DURATION.normal,
                    ease: EASING.apple,
                },
        },
        exit: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : -8,
            transition: shouldReduceMotion
                ? REDUCED_MOTION_TRANSITION
                : {
                    duration: DURATION.fast,
                    ease: EASING.easeOut,
                },
        },
    };

    return (
        <motion.div
            initial="hidden"
            animate="enter"
            exit="exit"
            variants={pageVariants}
        >
            {children}
        </motion.div>
    );
}

