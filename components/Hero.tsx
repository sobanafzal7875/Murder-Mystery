"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface HeroProps {
    isVisible?: boolean;
}

export default function Hero({ isVisible = true }: HeroProps) {
    const heroRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const stampRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLButtonElement>(null);
    const scrollIndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isVisible) return;

        const ctx = gsap.context(() => {
            // Entrance Animation
            const heroTL = gsap.timeline({ delay: 0.8 });
            heroTL
                .to(stampRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.5)" })
                .to(titleRef.current, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.3")
                .to(lineRef.current, { width: "220px", duration: 0.8, ease: "power2.out" }, "-=0.5")
                .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.4")
                .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.3)" }, "-=0.3")
                .to(scrollIndRef.current, { opacity: 1, duration: 0.5 }, "-=0.2");

            // Parallax
            gsap.to(bgRef.current, {
                yPercent: 12,
                rotateX: 3,
                scale: 1.05,
                ease: "none",
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // Mouse Parallax
            const onMouseMove = (e: MouseEvent) => {
                const xPct = (e.clientX / window.innerWidth - 0.5) * 2;
                const yPct = (e.clientY / window.innerHeight - 0.5) * 2;
                gsap.to(bgRef.current, {
                    rotateY: xPct * 3,
                    rotateX: -yPct * 2,
                    duration: 1.5,
                    ease: "power1.out",
                });
            };
            window.addEventListener("mousemove", onMouseMove);

            // Glitch interval
            const glitchInterval = setInterval(() => {
                gsap.to(titleRef.current, {
                    x: (Math.random() - 0.5) * 8,
                    skewX: (Math.random() - 0.5) * 4,
                    duration: 0.06,
                    repeat: 4,
                    yoyo: true,
                    ease: "none",
                    onComplete: () => { gsap.set(titleRef.current, { x: 0, skewX: 0 }); },
                });
            }, 6000);

            return () => {
                window.removeEventListener("mousemove", onMouseMove);
                clearInterval(glitchInterval);
            };
        }, heroRef);

        return () => ctx.revert();
    }, [isVisible]);

    return (
        <section
            ref={heroRef}
            id="hero"
            className="h-screen relative flex items-center justify-center overflow-hidden perspective-1200 px-6 md:px-12 lg:px-20"
        >
            <div
                ref={bgRef}
                className="hero-bg-layer absolute inset-[-10%] bg-[url('/bg-img.png')] bg-cover bg-center origin-center will-change-transform opacity-[0.35]"
            />

            {/* Darker blend for the fixed image */}
            {/* <div className="absolute inset-0 bg-gradient-to-b from-[#0d0b08]/40 via-[#0d0b08]/50 to-[#0d0b08] z-[1] opacity-100" /> */}

            {/* Amber Lamp Glow */}
            <div className="lamp-glow absolute top-[-5%] left-[-8%] w-[55vw] h-[55vh] bg-[radial-gradient(ellipse,_rgba(200,100,10,0.18)_0%,_transparent_70%)] z-[2] pointer-events-none animate-[flickerGlow_4s_ease-in-out_infinite_alternate]" />

            <div className="hero-content relative z-10 text-center flex flex-col items-center">
                <div
                    ref={stampRef}
                    className="classified-stamp font-bebas text-[clamp(0.7rem,1.5vw,1rem)] tracking-[0.5em] text-blood border-2 border-blood px-4 py-1 -rotate-2 opacity-0 mb-8 shadow-[0_0_18px_rgba(139,0,0,0.4),inset_0_0_18px_rgba(139,0,0,0.1)] text-shadow-glow"
                >
                    ⬛ TOP SECRET — CLASSIFIED ⬛
                </div>

                <h1
                    ref={titleRef}
                    className="hero-title font-playfair text-[clamp(3.5rem,10vw,9rem)] font-black leading-[0.9] tracking-[-0.02em] text-transparent bg-clip-text bg-gradient-to-br from-[#e8d5a3] via-[#c8a855] to-[#8b6914] opacity-0 relative"
                    style={{ backgroundImage: "linear-gradient(135deg, #e8d5a3 0%, #c8a855 40%, #8b6914 70%, #e8d5a3 100%)" }}
                >
                    SHADOW<br /><span className="text-blood drop-shadow-[0_0_30px_rgba(139,0,0,0.6)]">FILES</span>
                </h1>

                <div ref={lineRef} className="hero-line w-0 h-[1px] bg-gradient-to-r from-transparent via-amber to-transparent my-7 mx-auto" />

                <p
                    ref={subtitleRef}
                    className="hero-subtitle font-special-elite text-[clamp(0.85rem,2vw,1.3rem)] tracking-[0.25em] text-[#d4b483]/70 mt-6 opacity-0 uppercase"
                >
                    A DOCUMENTARY INVESTIGATION INTO THE MURDERS THAT SHOOK LONDON<span className="blink">_</span>
                </p>

                <button
                    ref={ctaRef}
                    className="hero-cta relative inline-flex items-center gap-3 font-bebas text-[1.1rem] tracking-[0.3em] text-[#0d0b08] bg-gradient-to-br from-[#c8860a] to-[#8b5e0a] px-10 py-3.5 border-none cursor-crosshair opacity-0 overflow-hidden clip-path-polygon hover:shadow-[0_0_30px_rgba(200,134,10,0.5),0_0_60px_rgba(139,0,0,0.3)] transition-shadow group mt-8"
                    style={{ clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)" }}
                >
                    <span className="w-0 h-0 border-y-[8px] border-y-transparent border-l-[16px] border-l-current" />
                    UNCOVER THE TRUTH
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-400" />
                </button>
            </div>

            <div
                ref={scrollIndRef}
                className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-0"
            >
                <span className="font-bebas text-[0.7rem] tracking-[0.4em] text-[#d4b483]/50">SCROLL TO ENTER</span>
                <div className="scroll-line w-[1px] h-[50px] bg-gradient-to-b from-amber to-transparent animate-[scrollPulse_2s_ease-in-out_infinite]" />
            </div>
        </section>
    );
}
