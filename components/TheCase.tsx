"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function TheCase() {
    const sectionRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal animations
            gsap.fromTo(
                leftRef.current,
                { opacity: 0, x: -40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: leftRef.current,
                        start: "top 80%",
                        toggleActions: "play none none none",
                    },
                }
            );

            gsap.fromTo(
                rightRef.current,
                { opacity: 0, x: 40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: rightRef.current,
                        start: "top 80%",
                        toggleActions: "play none none none",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="the-case"
            className="min-h-screen bg-[#0a0805] px-6 md:px-12 lg:px-20 py-[10vh] relative overflow-hidden flex items-center"
        >
            <div className="absolute top-[60px] left-0 w-full h-[3px] opacity-70 bg-[repeating-linear-gradient(to_right,#f5c842_0px,#f5c842_20px,#1a1005_20px,#1a1005_25px,#f5c842_25px,#f5c842_45px,#1a1005_45px,#1a1005_50px)]" />
            <div className="absolute bottom-[60px] left-0 w-full h-[3px] opacity-70 bg-[repeating-linear-gradient(to_right,#f5c842_0px,#f5c842_20px,#1a1005_20px,#1a1005_25px,#f5c842_25px,#f5c842_45px,#1a1005_45px,#1a1005_50px)]" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[6vw] max-w-[1200px] mx-auto items-center w-full">
                <div ref={leftRef} className="case-text relative z-[2]">
                    <div className="font-bebas text-[0.75rem] tracking-[0.6em] text-blood mb-4 flex items-center gap-3">
                        FILE NO. 1947 — LONDON PD
                        <span className="flex-1 h-[1px] bg-blood opacity-50" />
                    </div>
                    <h2 className="font-playfair text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.1] mb-8 text-paper">
                        The Case That<br /><em className="italic text-amber">Nobody Dared</em><br />Speak Of
                    </h2>
                    <p className="text-[1rem] leading-[1.85] text-paper/70 mb-8">
                        Seven victims. Three boroughs. One shadow that moved through London&apos;s fog like it was born from it.
                        The Metropolitan Police closed the file in 1952. They said it was an accident.
                        They lied.
                    </p>
                    <p className="text-[1rem] leading-[1.85] text-paper/70 mb-8">
                        Fifty years later, a locked box was found beneath the floorboards of a demolished police station.
                        Inside: 847 pages they never wanted us to find.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["UNSOLVED", "7 VICTIMS", "5 BOROUGHS", "CLASSIFIED 1952"].map((tag) => (
                            <span key={tag} className="font-bebas text-[0.7rem] tracking-[0.2em] bg-amber/12 border border-amber/30 text-amber px-2.5 py-1">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div ref={rightRef} className="relative">
                    <div className="dossier-card relative bg-[#1a1408] border border-amber/20 p-8 rotate-[1.5deg] shadow-[4px_4px_0_rgba(0,0,0,0.5),0_0_40px_rgba(0,0,0,0.5),inset_0_0_60px_rgba(0,0,0,0.3)]">
                        <div className="absolute top-3 right-[-8px] bg-blood text-white font-bebas text-[0.7rem] tracking-[0.3em] px-3 py-1 rotate-90 origin-top-right whitespace-nowrap">
                            CLASSIFIED
                        </div>
                        {/* Dashed Border Overlay */}
                        <div className="absolute inset-1.5 border border-dashed border-amber/15 pointer-events-none" />

                        <div className="w-full h-[220px] bg-gradient-to-br from-[#2a2010] to-[#1a1408] border-2 border-amber/30 mb-5 relative overflow-hidden">
                            {/* Crime scene SVG placeholder */}
                            <svg width="100%" height="100%" viewBox="0 0 400 220" className="opacity-60">
                                <rect width="400" height="220" fill="#1a1206" />
                                <ellipse cx="200" cy="140" rx="80" ry="40" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4,3" />
                                <ellipse cx="230" cy="155" rx="22" ry="12" fill="rgba(120,0,0,0.35)" />
                                <rect x="170" y="85" width="14" height="14" fill="rgba(200,134,10,0.7)" />
                                <text x="177" y="96" fontSize="9" fill="#0d0b08" textAnchor="middle" fontWeight="bold">1</text>
                                <text x="10" y="210" fontSize="8" fill="rgba(200,134,10,0.3)" fontFamily="monospace">CASE FILE #1947 — DO NOT DISTRIBUTE</text>
                            </svg>
                        </div>

                        <div className="font-courier text-[0.78rem] text-paper/60 leading-relaxed">
                            <div className="border-b border-amber/15 pb-3 mb-3">
                                <span className="text-paper/40 italic">CASE REF:</span> &nbsp;SF-1947-LON-07<br />
                                <span className="text-paper/40 italic">DATE:</span> &nbsp;&nbsp;&nbsp;&nbsp;14 NOV 1947, 02:31<br />
                                <span className="text-paper/40 italic">LOCATION:</span> WHITECHAPEL — REAR ALLEY
                            </div>
                            <p>
                                Primary scene photographed before forensic team arrival. <span className="text-blood font-bold">Evidence markers</span> 1 through 9 placed by unknown party.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 mt-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="aspect-[3/4] bg-gradient-to-br from-[#2a2010] to-[#3a2815] border border-amber/20 relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber/10 to-transparent" />
                                    <span className="absolute bottom-1 right-1 text-[0.55rem] text-amber/50 font-courier">PH-0{i}</span>
                                </div>
                            ))}
                        </div>

                        <div className="absolute bottom-3 right-3 opacity-[0.06] text-[2.5rem]">☁</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
