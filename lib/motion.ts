/**
 * LUMEN Centralized Motion System & Design Tokens
 * Standardized timing, easing, physics, and variant presets.
 */

import type { Transition, Variants } from 'framer-motion';

// ============================================================================
// 1. DURATION TOKENS (in seconds)
// ============================================================================
export const DURATION = {
    instant: 0.1,
    fast: 0.2,
    normal: 0.4,
    moderate: 0.6,
    slow: 0.9,
    cinematic: 1.2,
} as const;

// ============================================================================
// 2. EASING TOKENS (Cubic Bezier curves)
// ============================================================================
export const EASING = {
    // Apple-style smooth deceleration curve (primary UI standard)
    apple: [0.22, 1, 0.36, 1] as const,

    // Crisp, energetic reveal easing
    reveal: [0.16, 1, 0.3, 1] as const,

    // Smooth cinematic curve for hero and storytelling sections
    cinematic: [0.25, 0.1, 0.25, 1] as const,

    // Standard CSS equivalents for clean exits
    easeOut: [0, 0, 0.2, 1] as const,
    easeInOut: [0.4, 0, 0.2, 1] as const,
    sharp: [0.4, 0, 0.6, 1] as const,
} as const;

// ============================================================================
// 3. SPRING PHYSICS CONFIGURATIONS
// ============================================================================
export const SPRING = {
    // Quick, tight response for micro-interactions, toggles, badges
    snappy: {
        type: "spring",
        stiffness: 400,
        damping: 30,
        mass: 0.8,
    } satisfies Transition,

    // Smooth, organic response for layout transitions, cards, swatches
    gentle: {
        type: "spring",
        stiffness: 200,
        damping: 25,
        mass: 1,
    } satisfies Transition,

    // Controlled bounce for playful interactions (e.g. wishlist heart, cart badge)
    bouncy: {
        type: "spring",
        stiffness: 300,
        damping: 18,
        mass: 1,
    } satisfies Transition,

    // Heavy, luxurious feel for drawers and modal sidebars
    drawer: {
        type: "spring",
        stiffness: 260,
        damping: 28,
        mass: 1,
    } satisfies Transition,

    // Magnetic cursor attraction physics
    magnetic: {
        type: "spring",
        stiffness: 250,
        damping: 20,
        mass: 0.5,
    } satisfies Transition,
} as const;

// ============================================================================
// 4. STANDARDIZED TRANSITIONS
// ============================================================================
export const TRANSITIONS = {
    fast: {
        duration: DURATION.fast,
        ease: EASING.easeOut,
    } satisfies Transition,

    standard: {
        duration: DURATION.normal,
        ease: EASING.apple,
    } satisfies Transition,

    moderate: {
        duration: DURATION.moderate,
        ease: EASING.apple,
    } satisfies Transition,

    cinematic: {
        duration: DURATION.cinematic,
        ease: EASING.cinematic,
    } satisfies Transition,

    reveal: {
        duration: DURATION.slow,
        ease: EASING.reveal,
    } satisfies Transition,
} as const;

// ============================================================================
// 5. REDUCED MOTION SAFE VARIANTS & HELPERS
// ============================================================================

/**
 * Fallback transition used when prefers-reduced-motion is enabled.
 * Removes spatial translation and simplifies to an immediate opacity change.
 */
export const REDUCED_MOTION_TRANSITION: Transition = {
    duration: 0.01,
    ease: "linear",
};

// ============================================================================
// 6. REUSABLE VARIANT PRESETS
// ============================================================================

export const fadeInVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: TRANSITIONS.standard,
    },
};

export const slideUpVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: TRANSITIONS.moderate,
    },
};

export const revealVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: TRANSITIONS.reveal,
    },
};

export const staggerContainerVariants = (staggerDelay = 0.08, initialDelay = 0): Variants => ({
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: staggerDelay,
            delayChildren: initialDelay,
        },
    },
});

export const scaleVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: TRANSITIONS.standard,
    },
};
