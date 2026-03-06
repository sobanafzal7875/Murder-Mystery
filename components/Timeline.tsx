"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const events = [
    {
        time: "OCTOBER 3, 1947 — 22:14",
        title: "The First Body",
        detail: "A dockworker discovers the remains of Margaret Ashford near the Thames embankment. No wallet, no identification. The report is filed as \"unknown vagrant.\"",
        side: "left",
    },
    {
        time: "OCTOBER 17, 1947 — 03:47",
        title: "The Second Murder",
        detail: "Harold Beckett, a solicitor, found in his own locked study. No signs of forced entry. The window latch had been tampered from the inside.",
        side: "right",
    },
    {
        time: "NOVEMBER 14, 1947 — 02:31",
        title: "The Photograph That Changed Everything",
        detail: "A crime scene photograph is developed at the police lab. In the background, reflected in a mirror: a figure who should not be there. The photograph is immediately classified.",
        side: "left",
        critical: true,
    },
    {
        time: "MARCH 3, 1952",
        title: "The Case Is Closed",
        detail: "Commissioner Aldred signs the order. \"Inconclusive. Case closed.\" He retires four months later. His memoirs, published in 1968, never mention the Whitechapel killings.",
        side: "right",
    },
    {
        time: "JULY 2019",
        title: "The Box Beneath the Floor",
        detail: "During demolition of the old Stepney Green station, a lead-lined box is discovered. Inside: original case files, witness testimonies, and a handwritten note signed \"E.W.\"",
        side: "left",
        highlight: true,
    },
];

export default function Timeline() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Rotate section on scroll
            gsap.to(containerRef.current, {
                rotateX: 2,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5,
                },
            });

            // Timeline Header reveal
            gsap.fromTo(
                ".timeline-header",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".timeline-header",
                        start: "top 85%",
                    },
                }
            );

            // Timeline items reveal
            gsap.utils.toArray(".timeline-item").forEach((item: any, i) => {
                gsap.fromTo(
                    item,
                    { opacity: 0, x: i % 2 === 0 ? -30 : 30 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: { trigger: item, start: "top 82%" },
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            id="timeline"
            className="min-h-screen bg-gradient-to-b from-[#0a0805] to-[#0d0b08] px-6 md:px-12 lg:px-20 py-[10vh] relative overflow-hidden"
        >
            <div className="timeline-line absolute left-1/2 top-[15vh] bottom-[10vh] w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-amber/30 to-transparent pointer-events-none" />

            <div className="timeline-header text-center mb-[10vh] opacity-0 px-6">
                <div className="font-bebas text-[0.8rem] tracking-[0.6em] text-blood mb-4 flex items-center justify-center gap-3">
                    CHRONOLOGY OF EVENTS
                </div>
                <h2 className="font-playfair text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-paper leading-tight">
                    The <span className="italic text-amber">Night</span> London<br />Forgot to Remember
                </h2>
            </div>

            <div className="max-w-[1000px] mx-auto flex flex-col gap-20 relative px-6 md:px-10">
                {events.map((event, i) => (
                    <div
                        key={i}
                        className={cn(
                            "timeline-item grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-8 md:gap-12 opacity-0",
                            event.side === "right" ? "md:text-left" : "md:text-right"
                        )}
                    >
                        {/* Left Side Content */}
                        <div className="hidden md:block">
                            {event.side === "left" && <TimelineContent event={event} align="right" />}
                        </div>

                        {/* Center Dot */}
                        <div className="hidden md:flex flex-col items-center pt-2 w-10">
                            <div className={cn(
                                "w-4 h-4 rounded-full flex-shrink-0 z-10",
                                event.critical ? "bg-blood shadow-[0_0_20px_rgba(139,0,0,0.8)]" :
                                    event.highlight ? "bg-amber shadow-[0_0_25px_rgba(200,134,10,0.9)] w-[20px] h-[20px]" :
                                        "bg-amber shadow-[0_0_18px_rgba(200,134,10,0.6)]"
                            )} />
                        </div>

                        {/* Right Side Content */}
                        <div className="hidden md:block">
                            {event.side === "right" && <TimelineContent event={event} align="left" />}
                        </div>

                        {/* Mobile View */}
                        <div className="md:hidden flex gap-6">
                            <div className={cn(
                                "w-3 h-3 rounded-full mt-2 flex-shrink-0",
                                event.critical ? "bg-blood" : "bg-amber"
                            )} />
                            <TimelineContent event={event} align="left" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function TimelineContent({ event, align }: { event: typeof events[0], align: "left" | "right" }) {
    return (
        <div className={cn(
            "flex flex-col",
            align === "right" ? "md:items-end md:text-right" : "md:items-start md:text-left"
        )}>
            <div className="font-bebas text-[0.8rem] tracking-[0.35em] text-blood mb-2 uppercase">
                {event.time}
            </div>
            <div className="font-playfair text-[1.3rem] font-bold text-paper mb-3">
                {event.title}
            </div>
            <p className="text-[0.9rem] leading-[1.8] text-[#d4b483]/60 max-w-[400px]">
                {event.detail}
            </p>
        </div>
    );
}
