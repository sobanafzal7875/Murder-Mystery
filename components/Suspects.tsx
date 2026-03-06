"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const suspects = [
    {
        name: "EDGAR WHITMORE",
        role: "RETIRED INSPECTOR — METROPOLITAN POLICE",
        desc: "First to arrive at three of the seven scenes. Authored all official reports. Retired six weeks after the case was closed — with a full pension and a cottage in Cornwall.",
        tags: ["ALIBI UNVERIFIED", "MOTIVE: UNKNOWN"],
        threat: "91%",
        status: "PRIME SUSPECT",
    },
    {
        name: "VICTORIA HARGROVE",
        role: "WIDOW — KNOWN ASSOCIATE OF VICTIM 3",
        desc: "Inherited a substantial estate upon her husband's sudden death in 1945. Seen near the scene of the final murder. Her letters to the police were never logged into evidence.",
        tags: ["LETTERS MISSING", "FINANCIAL MOTIVE"],
        threat: "67%",
        status: "PERSON OF INTEREST",
    },
    {
        name: "DR. ALISTAIR MOOR",
        role: "PATHOLOGIST — ST. BARTHOLOMEW'S HOSPITAL",
        desc: "Performed autopsies on victims 2, 4, and 6. Altered cause of death on two reports, blaming \"cardiac episodes.\" His medical license was quietly reinstated after the case closed.",
        tags: ["REPORTS ALTERED", "COVER-UP?"],
        threat: "78%",
        status: "PERSON OF INTEREST",
    },
    {
        name: "THOMAS \"THE FOX\" REILLY",
        role: "KNOWN CRIMINAL — EAST END GANG LEADER",
        desc: "Originally the prime suspect. Alibi provided by three witnesses — all of whom disappeared before trial. Officially cleared. Documentary evidence suggests otherwise.",
        tags: ["WITNESSES VANISHED", "CLEARED BY WHITMORE"],
        threat: "84%",
        status: "CLEARED — DISPUTED",
    },
];

export default function Suspects() {
    const containerRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 3D Scroll Track
            gsap.to(trackRef.current, {
                rotateY: -6,
                rotateX: 2,
                x: "-4%",
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 2,
                },
            });

            // Reveal Header
            gsap.fromTo(
                ".suspects-header",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".suspects-header",
                        start: "top 83%",
                    },
                }
            );

            // Card Stagger Reveal
            gsap.fromTo(
                ".suspect-card",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".suspects-track",
                        start: "top 83%",
                    },
                }
            );

            // Threat bar animations
            document.querySelectorAll(".threat-fill").forEach((bar) => {
                const targetW = (bar as HTMLElement).dataset.w;
                ScrollTrigger.create({
                    trigger: bar,
                    start: "top 90%",
                    onEnter: () => gsap.to(bar, { width: targetW, duration: 1.5, ease: "power2.out" }),
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            id="suspects"
            className="min-h-screen bg-[#0a0805] px-6 md:px-12 lg:px-20 py-[10vh] relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_49px,rgba(200,134,10,0.03)_50px),repeating-linear-gradient(90deg,transparent,transparent_49px,rgba(200,134,10,0.03)_50px)]" />

            <div className="suspects-header text-center mb-[6vh] opacity-0 max-w-2xl mx-auto">
                <div className="font-bebas text-[0.75rem] tracking-[0.6em] text-blood mb-4 flex items-center justify-center gap-3">
                    PERSONS OF INTEREST
                </div>
                <h2 className="font-playfair text-[clamp(2rem,5vw,3.5rem)] font-bold text-paper leading-tight">
                    The <span className="italic text-amber">Suspects</span>
                </h2>
            </div>

            <div ref={trackRef} className="suspects-track flex flex-col md:flex-row gap-8 perspective-1000 items-center justify-center">
                {suspects.map((suspect, i) => (
                    <SuspectCard key={i} suspect={suspect} />
                ))}
            </div>
        </section>
    );
}

function SuspectCard({ suspect }: { suspect: typeof suspects[0] }) {
    const cardRef = useRef<HTMLDivElement>(null);

    const onMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(cardRef.current, {
            rotateY: x * 14,
            rotateX: -y * 14,
            z: 30,
            duration: 0.4,
            ease: "power1.out",
        });
    };

    const onMouseLeave = () => {
        gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, z: 0, duration: 0.6, ease: "power2.out" });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className="suspect-card flex-shrink-0 w-full max-w-[280px] bg-gradient-to-br from-[#1e1810] to-[#13100a] border border-amber/15 p-0 relative overflow-hidden group transition-colors hover:border-amber/50 cursor-crosshair perspective-1000 transform-gpu opacity-0"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-blood/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="w-full h-[200px] bg-gradient-to-br from-[#2a2010] to-[#1a1408] flex items-center justify-center border-b border-amber/15 relative overflow-hidden">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#3a2815] to-[#2a2010] border-2 border-amber/30 flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber/40">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </div>
                <span className={cn(
                    "absolute top-3 left-3 font-bebas text-[0.65rem] tracking-[0.3em] px-2.5 py-1 border",
                    suspect.status === "PRIME SUSPECT" ? "text-blood border-blood bg-blood/10" :
                        suspect.status.includes("DISPUTED") ? "text-[#4a7c4a] border-[#4a7c4a] bg-[#4a7c4a]/10" :
                            "text-amber border-amber bg-amber/10"
                )}>
                    {suspect.status}
                </span>
            </div>

            <div className="p-5">
                <div className="font-playfair text-[1.3rem] font-bold text-paper mb-1 group-hover:text-amber transition-colors">
                    {suspect.name}
                </div>
                <div className="font-special-elite text-[0.75rem] tracking-[0.2em] text-[#d4b483]/45 mb-4 uppercase">
                    {suspect.role}
                </div>
                <p className="text-[0.82rem] leading-[1.7] text-paper/60 mb-4 h-[100px] overflow-y-auto custom-scrollbar">
                    {suspect.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {suspect.tags.map(tag => (
                        <span key={tag} className="font-bebas text-[0.65rem] tracking-[0.1em] border border-amber/20 bg-amber/5 text-amber px-2 py-0.5">
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="flex items-center gap-2 font-bebas text-[0.65rem] tracking-[0.2em] text-[#d4b483]/40 uppercase">
                    <span>THREAT</span>
                    <div className="flex-1 h-[3px] bg-white/5 relative overflow-hidden">
                        <div className="threat-fill absolute inset-y-0 left-0 bg-gradient-to-r from-amber to-blood w-0" data-w={suspect.threat} />
                    </div>
                    <span className="text-paper/60">{suspect.threat}</span>
                </div>
            </div>

            <div className="absolute bottom-3 right-3 opacity-[0.06] text-[2.5rem]">🔍</div>
        </div>
    );
}
