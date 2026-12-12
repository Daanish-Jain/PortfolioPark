"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Train, Sparkles, Landmark, ArrowLeft, ArrowRight, X } from "lucide-react";

interface AcademyArrivalProps {
  onCompleteArrival: () => void;
  onBack?: () => void;
}

export default function AcademyArrival({ onCompleteArrival, onBack }: AcademyArrivalProps) {
  const [showSignInfo, setShowSignInfo] = useState(false);
  const [isDoorHovered, setIsDoorHovered] = useState(false);
  const [isSignHovered, setIsSignHovered] = useState(false);

  return (
    <div className="relative w-full h-screen bg-[#110E0C] flex flex-col justify-between overflow-hidden select-none">

      {/* ─── 16:9 PROPORTIONAL IMAGE & ANCHORED PINS CONTAINER ─── */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-0">
        <div className="relative w-full h-full aspect-[16/9] max-h-screen max-w-[177.78vh] flex items-center justify-center">

          {/* Outdoor Facade Image */}
          <img
            src="/images/academy/Academy Outside.png"
            alt="The Academy Outdoor Facade"
            className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.03] select-none"
          />

          {/* Soft Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25 pointer-events-none" />

          {/* ─── GLOWING NODE 1: MAIN ENTRANCE DOOR (LOCKED TO ARCHED PORTAL) ─── */}
          <div className="absolute top-[67.8%] left-[50.4%] -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto">
            <div className="relative flex flex-col items-center">

              {/* Hover Tooltip: "Click to step inside" */}
              <AnimatePresence>
                {isDoorHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full mb-3 px-3.5 py-1.5 rounded-xl bg-[#1C1814]/95 backdrop-blur-md border border-[#C9A84C] text-white text-xs font-mono whitespace-nowrap shadow-2xl pointer-events-none flex items-center gap-1.5"
                  >
                    <span className="text-[#E6C66E] font-serif font-bold">Click to step inside</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E6C66E]" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive Button on Main Door */}
              <button
                onClick={onCompleteArrival}
                onMouseEnter={() => setIsDoorHovered(true)}
                onMouseLeave={() => setIsDoorHovered(false)}
                aria-label="Click to step inside The Academy"
                className="relative group cursor-pointer flex items-center justify-center p-3"
              >
                {/* Outer Pulsing Glow */}
                <span className="absolute w-10 h-10 rounded-full bg-[#C9A84C] animate-ping opacity-60 pointer-events-none" />
                <span className="absolute w-12 h-12 rounded-full bg-[#D4AF37]/30 blur-sm pointer-events-none" />

                {/* Glowing Center Badge */}
                <div className="relative w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#8A5A36] text-white border-2 border-[#E6C66E] shadow-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:bg-[#C9A84C] group-hover:text-black">
                  <Landmark className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>

          {/* ─── GLOWING NODE 2: THE ACADEMY SIGN (LOCKED EXACTLY OVER THE ENGRAVED PLAQUE) ─── */}
          <div className="absolute top-[74.9%] left-[80.6%] -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto">
            <div className="relative flex flex-col items-center">

              {/* Hover Tooltip: "Click for overview" */}
              <AnimatePresence>
                {isSignHovered && !showSignInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full mb-3 px-3 py-1 rounded-xl bg-[#1C1814]/95 backdrop-blur-md border border-[#C9A84C] text-white text-[11px] font-mono whitespace-nowrap shadow-2xl pointer-events-none"
                  >
                    <span className="text-[#E6C66E]">About The Academy</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive Button on Sign Plaque */}
              <button
                onClick={() => setShowSignInfo(!showSignInfo)}
                onMouseEnter={() => setIsSignHovered(true)}
                onMouseLeave={() => setIsSignHovered(false)}
                aria-label="The Academy Sign Welcome Info"
                className="relative group cursor-pointer flex items-center justify-center p-3"
              >
                {/* Outer Pulsing Glow */}
                <span className="absolute w-9 h-9 rounded-full bg-[#C9A84C] animate-ping opacity-60 pointer-events-none" />
                <span className="absolute w-11 h-11 rounded-full bg-[#D4AF37]/30 blur-sm pointer-events-none" />

                {/* Glowing Center Badge */}
                <div className="relative w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#1C1814]/95 text-[#E6C66E] border-2 border-[#C9A84C] shadow-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:bg-[#C9A84C] group-hover:text-black">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Floating Welcome & Description Card when clicked */}
              <AnimatePresence>
                {showSignInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-full right-0 mb-3 w-72 sm:w-80 p-5 rounded-2xl bg-[#1C1814]/95 backdrop-blur-md border border-[#C9A84C]/60 text-white shadow-2xl z-40"
                  >
                    <div className="flex items-start justify-between pb-2 border-b border-white/10 gap-2">
                      <div>
                        <span className="text-[10px] font-mono tracking-widest uppercase text-[#C9A84C] block">
                          WELCOME TO
                        </span>
                        <h3 className="text-base font-serif font-bold text-white">
                          The Academy
                        </h3>
                      </div>
                      <button
                        onClick={() => setShowSignInfo(false)}
                        className="text-slate-400 hover:text-white text-xs p-1 rounded cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 space-y-2 text-xs text-slate-300 leading-relaxed font-sans">
                      <p>
                        A prestigious academic institution inside Daanish Land where professional experiences are showcased as research exhibits.
                      </p>
                      <p className="text-[11px] text-[#E6C66E] font-serif italic">
                        Step inside to explore the IIT Delhi IoT & Computer Vision research chambers, library, and reflective galleries.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>

      {/* ─── TOP BAR: CLEAN ALIGNED HEADER ─── */}
      <header className="relative z-40 w-full p-4 md:p-6 flex items-center justify-between pointer-events-auto">

        {/* TOP LEFT: Return to Monorail Button */}
        {onBack ? (
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-full text-xs font-mono bg-[#1C1814]/80 hover:bg-[#1C1814] backdrop-blur-md border border-[#D5CEC2]/40 hover:border-[#C9A84C] text-white flex items-center gap-2 shadow-lg transition-all hover:scale-105 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Return to Monorail</span>
          </button>
        ) : (
          <div />
        )}

        {/* TOP RIGHT: The Academy Station Title Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1814]/80 backdrop-blur-md border border-[#C9A84C]/50 text-xs font-mono text-[#E6C66E] shadow-xl">
          <Train className="w-3.5 h-3.5 text-[#C9A84C]" />
          <span className="tracking-wider uppercase font-bold">THE ACADEMY STATION</span>
        </div>

      </header>

      {/* Bottom spacer for balanced framing */}
      <div className="relative z-10 p-4 pointer-events-none" />

    </div>
  );
}
