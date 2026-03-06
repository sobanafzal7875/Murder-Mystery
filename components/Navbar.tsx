"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-[1000] px-6 md:px-12 lg:px-20 py-5 transition-all duration-300 flex items-center justify-between",
                scrolled
                    ? "bg-[#0d0b08]/97 border-b border-amber/10 py-3.5"
                    : "bg-gradient-to-b from-[#0d0b08]/90 to-transparent"
            )}
        >
            <div className="font-bebas text-[1.4rem] tracking-[0.15em] text-paper">
                SHADOW<span className="text-blood">FILES</span>
            </div>
            <ul className="hidden md:flex gap-10 list-none">
                {["THE CASE", "SUSPECTS", "TIMELINE", "WATCH"].map((link) => (
                    <li key={link}>
                        <a
                            href={`#${link.toLowerCase().replace(" ", "-")}`}
                            className="font-bebas text-[0.8rem] tracking-[0.3em] text-paper/60 hover:text-amber transition-colors uppercase"
                        >
                            {link}
                        </a>
                    </li>
                ))}
            </ul>
            <button className="font-bebas text-[0.75rem] tracking-[0.3em] text-blood border border-blood px-5 py-2 hover:bg-blood hover:text-white hover:shadow-[0_0_20px_rgba(139,0,0,0.4)] transition-all cursor-crosshair uppercase">
                REQUEST ACCESS
            </button>
        </nav>
    );
}
