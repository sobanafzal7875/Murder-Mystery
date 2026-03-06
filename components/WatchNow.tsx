"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function WatchNow() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const bigNumRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Dramatic camera tilt
            gsap.fromTo(
                sectionRef.current,
                { rotateX: 6, scale: 0.96 },
                {
                    rotateX: 0,
                    scale: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "top 30%",
                        scrub: 1.5,
                    },
                }
            );

            // Big number parallax
            gsap.to(bigNumRef.current, {
                y: "-30%",
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 2,
                },
            });

            // Reveal content
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: contentRef.current, start: "top 83%" },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="watch"
            className="min-h-[60vh] bg-[#0d0b08] flex items-center justify-center text-center px-6 md:px-12 lg:px-20 py-[10vh] relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,0,0,0.12)_0%,transparent_60%)] pointer-events-none" />

            <div
                ref={bigNumRef}
                className="big-number font-bebas text-[clamp(6rem,20vw,18rem)] leading-none text-transparent stroke-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 user-select-none whitespace-nowrap opacity-20"
                style={{ WebkitTextStroke: "1px rgba(200,134,10,0.15)" }}
            >
                1947
            </div>

            <div ref={contentRef} className="watch-content relative z-[2] opacity-0 reveal max-w-2xl">
                <div className="font-bebas text-[0.8rem] tracking-[0.7em] text-blood mb-6 uppercase">
                    NOW STREAMING — CLASSIFIED RELEASE
                </div>
                <h2 className="font-playfair text-[clamp(2rem,6vw,5rem)] font-black text-paper mb-8 leading-[1.1]">
                    Are You Ready<br />for the <span className="text-blood italic">Truth?</span>
                </h2>
                <p className="font-special-elite text-[1rem] text-[#d4b483]/55 mb-10 max-w-[500px] mx-auto leading-[1.7]">
                    Six episodes. Seventy years of silence. One documentary series that the Metropolitan Police tried to bury — twice.
                </p>
                <button className="watch-btn inline-flex items-center gap-4 font-bebas text-[1rem] tracking-[0.35em] text-paper bg-transparent border border-[#d4b483]/30 px-12 py-4 cursor-crosshair transition-all relative overflow-hidden active:scale-95 group">
                    <div className="play-icon w-0 h-0 border-y-[8px] border-y-transparent border-l-[16px] border-l-current" />
                    WATCH THE DOCUMENTARY
                    <div className="absolute inset-0 bg-gradient-to-r from-blood/15 to-transparent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400" />
                </button>
                <div className="mt-8 font-bebas text-[0.7rem] tracking-[0.4em] text-[#d4b483]/25 uppercase">
                    VIEWER DISCRETION ADVISED — CONTAINS CLASSIFIED MATERIAL
                </div>
            </div>
        </section>
    );
}
