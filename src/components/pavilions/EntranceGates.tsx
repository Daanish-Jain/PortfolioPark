"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trees, Compass, Volume2, VolumeX } from "lucide-react";

interface EntranceGatesProps {
  onEnter: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

export default function EntranceGates({ onEnter, soundEnabled, toggleSound }: EntranceGatesProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleEnterClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onEnter();
    }, 1800); // Allow time for gate swing animation
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-stone-cream font-sans">
      {/* Parallax Sunrays / Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/50 via-warm-ivory to-stone-cream pointer-events-none" />
      
      {/* Light Rays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/30 via-transparent to-transparent pointer-events-none opacity-80 blur-xl rotate-12" />

      {/* Swaying Background Trees/Forest Outline */}
      <div className="absolute bottom-0 w-full flex justify-between px-10 pointer-events-none opacity-40">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="text-soft-emerald/30 animate-wind-sway"
            style={{
              animationDelay: `${i * 1.2}s`,
              transformOrigin: "bottom center",
            }}
          >
            <Trees className="w-48 h-48 md:w-72 md:h-72" strokeWidth={0.5} />
          </motion.div>
        ))}
      </div>

      {/* Clouds moving slowly */}
      <motion.div
        initial={{ x: -100, opacity: 0.3 }}
        animate={{ x: "100vw", opacity: 0.5 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] left-0 text-text-muted/40 pointer-events-none font-serif text-lg tracking-widest uppercase italic"
      >
        ☁️ Clouds drifting in the afternoon sun
      </motion.div>

      {/* Title & Entrance Gates Overlay */}
      <div className="relative z-10 text-center max-w-2xl px-6 space-y-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-2"
        >
          <span className="text-xs uppercase tracking-widest text-warm-gold font-bold font-mono">
            Welcome to the digital realm of Daanish Jain
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-text-dark tracking-tight leading-tight">
            The Amusement Plaza
          </h1>
          <p className="text-sm md:text-base text-text-muted max-w-md mx-auto leading-relaxed">
            Spend a calm afternoon exploring an interactive showcase of artificial intelligence, computer vision research, and creative engineering.
          </p>
        </motion.div>

        {/* Enter Button */}
        {!isOpening && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            onClick={handleEnterClick}
            className="mt-6 px-8 py-3.5 bg-white border border-border-stone hover:border-royal-blue text-text-dark font-mono text-xs rounded-full shadow-md flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95 group cursor-pointer"
          >
            <Compass className="w-4 h-4 text-royal-blue group-hover:rotate-45 transition-transform duration-500" />
            ENTER THE PARK
          </motion.button>
        )}

        {/* Audio Toggle */}
        <button
          onClick={toggleSound}
          className="absolute bottom-[-100px] flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-royal-blue transition-colors cursor-pointer"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-royal-blue animate-pulse" /> MUSIC ON
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5" /> MUSIC MUTED
            </>
          )}
        </button>
      </div>

      {/* Decorative Gate Wings */}
      {/* Left Gate Wing */}
      <motion.div
        animate={isOpening ? { x: "-100%", opacity: 0 } : { x: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 left-0 w-1/2 h-full border-r border-border-stone/40 pointer-events-none flex items-center justify-end z-20"
        style={{ transformOrigin: "left center" }}
      >
        {/* Custom SVG gate panel */}
        <svg
          className="w-full h-full max-w-[400px] opacity-15 text-text-dark mr-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 100 200"
        >
          <path d="M100,0 C70,20 80,60 100,100 C70,120 80,180 100,200" strokeWidth="1" />
          <line x1="100" y1="20" x2="30" y2="40" strokeWidth="0.5" />
          <line x1="100" y1="60" x2="10" y2="80" strokeWidth="0.5" />
          <line x1="100" y1="100" x2="20" y2="120" strokeWidth="0.5" />
          <line x1="100" y1="140" x2="10" y2="160" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="8" strokeWidth="0.5" />
          <circle cx="50" cy="80" r="3" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* Right Gate Wing */}
      <motion.div
        animate={isOpening ? { x: "100%", opacity: 0 } : { x: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 right-0 w-1/2 h-full border-l border-border-stone/40 pointer-events-none flex items-center justify-start z-20"
        style={{ transformOrigin: "right center" }}
      >
        <svg
          className="w-full h-full max-w-[400px] opacity-15 text-text-dark ml-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 100 200"
        >
          <path d="M0,0 C30,20 20,60 0,100 C30,120 20,180 0,200" strokeWidth="1" />
          <line x1="0" y1="20" x2="70" y2="40" strokeWidth="0.5" />
          <line x1="0" y1="60" x2="90" y2="80" strokeWidth="0.5" />
          <line x1="0" y1="100" x2="80" y2="120" strokeWidth="0.5" />
          <line x1="0" y1="140" x2="90" y2="160" strokeWidth="0.5" />
          <circle cx="0" cy="100" r="8" strokeWidth="0.5" />
          <circle cx="50" cy="80" r="3" strokeWidth="0.5" />
        </svg>
      </motion.div>
    </div>
  );
}
