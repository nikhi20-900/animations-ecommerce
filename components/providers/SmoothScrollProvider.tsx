"use client";

import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function LenisGsapSync() {
    useLenis(() => {
        ScrollTrigger.update();
    });

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.refresh();
    }, []);

    return null;
}

export default function SmoothScrollProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            <LenisGsapSync />
            {children}
        </ReactLenis>
    );
}

