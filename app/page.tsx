"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TheCase from "@/components/TheCase";
import Suspects from "@/components/Suspects";
import Timeline from "@/components/Timeline";
import WatchNow from "@/components/WatchNow";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <main className="bg-[#0d0b08] min-h-screen" />;
  }

  return (
    <main className="relative min-h-screen bg-[#0d0b08]">
      {/* Intro Video Overlay */}
      <AnimatePresence>
        {!showContent && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[2000] bg-black flex items-center justify-center overflow-hidden"
          >
            <video
              autoPlay
              muted
              playsInline
              onEnded={() => setShowContent(true)}
              className="w-full h-full object-cover"
            >
              <source src="/mystery intro.MP4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Skip Button */}
            <button
              onClick={() => setShowContent(true)}
              className="absolute bottom-10 right-10 font-bebas text-white/40 tracking-[0.4em] hover:text-white transition-colors"
            >
              SKIP INTRO
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        {/* Visual Overlays */}
        <div className="grain" />
        <div className="vignette" />

        {/* Custom Cursor */}
        <CustomCursor />

        {/* Navigation */}
        <Navbar />

        {/* Hero Section */}
        <Hero isVisible={showContent} />

        {/* Content Sections */}
        <div className="relative z-10 flex flex-col">
          <TheCase />
          <Suspects />
          <Timeline />
          <WatchNow />
        </div>

        {/* Footer */}
        <Footer />
      </motion.div>
    </main>
  );
}
