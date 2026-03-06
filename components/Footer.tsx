"use client";

import React from "react";

export default function Footer() {
    return (
        <footer className="bg-[#0a0805] border-t border-amber/10 px-[5vw] py-12 text-center">
            <div className="font-bebas text-[1.6rem] tracking-[0.15em] text-[#d4b483]/30 mb-4 uppercase">
                SHADOW<span className="text-blood/40">FILES</span>
            </div>
            <div className="font-courier text-[0.72rem] text-[#d4b483]/20 tracking-[0.2em] leading-relaxed">
                CASE FILE #1947 — LONDON, ENGLAND — ALL EVIDENCE VERIFIED BY INDEPENDENT ARCHIVISTS<br />
                THIS IS A FICTIONAL DOCUMENTARY SERIES. ANY RESEMBLANCE TO REAL EVENTS IS COINCIDENTAL.
            </div>
        </footer>
    );
}
