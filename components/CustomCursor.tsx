"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            gsap.to(dotRef.current, { x: e.clientX, y: e.clientY, duration: 0.08 });
            gsap.to(ringRef.current, { x: e.clientX, y: e.clientY, duration: 0.22 });
        };

        window.addEventListener("mousemove", onMouseMove);

        const interactiveElements = document.querySelectorAll(
            "button, a, .suspect-card"
        );

        const onMouseEnter = () => {
            gsap.to(ringRef.current, {
                width: 60,
                height: 60,
                opacity: 0.7,
                duration: 0.2,
            });
        };

        const onMouseLeave = () => {
            gsap.to(ringRef.current, {
                width: 36,
                height: 36,
                opacity: 1,
                duration: 0.2,
            });
        };

        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", onMouseEnter);
            el.addEventListener("mouseleave", onMouseLeave);
        });

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", onMouseEnter);
                el.removeEventListener("mouseleave", onMouseLeave);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={dotRef}
                className="fixed top-0 left-0 w-2 h-2 bg-blood rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
            />
            <div
                ref={ringRef}
                className="fixed top-0 left-0 w-9 h-9 border border-amber/50 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
            />
        </>
    );
}
