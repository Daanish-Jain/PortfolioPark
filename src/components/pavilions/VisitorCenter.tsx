"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CursorCharacter from "@/components/CursorCharacter";
import { motion } from "framer-motion";

interface VisitorCenterProps {
  onBack: () => void;
  onNavigate?: (to: string) => void;
}

const WORDS_DATA = [
  { word: "Photographer", sentence: "A different way of slowing down and noticing the world.", x: "15%", y: "20%" },
  { word: "Adaptive", sentence: "I enjoy learning and adapting to new environments and challenges.", x: "85%", y: "20%" },
  { word: "Creative", sentence: "Finding the space where technology meets visual storytelling.", x: "12%", y: "50%" },
  { word: "Explorer", sentence: "I enjoy learning by building, experimenting, and getting things wrong (only to learn from them)", x: "88%", y: "50%" },
  { word: "Sporty", sentence: "I try to maintain this mentality for my training as well.", x: "20%", y: "85%" },
  { word: "Engineer", sentence: "Turning ideas into systems that actually work.", x: "80%", y: "85%" },
  { word: "Artist", sentence: "Not everything needs to be quantized; some things need to be felt.", x: "50%", y: "10%" },
  { word: "Curiosity", sentence: "I tend to ask one more question.", x: "50%", y: "90%" },
];


export default function VisitorCenter({ onBack, onNavigate }: VisitorCenterProps) {
  return (
    // Update the hex color here to exactly match your video's red!
    <div className="relative w-full h-screen" style={{ backgroundColor: "#b7030d" }}>
      {/* Minimal back button to ensure user is not trapped */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 z-50 p-3 bg-black/40 hover:bg-black/60 text-white/70 hover:text-white rounded-full transition-all cursor-pointer backdrop-blur-sm"
        title="Back to Plaza"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* Photography Gardens Polaroid Button */}
      <div className="absolute top-6 right-6 z-50 group">
        <button
          onClick={() => onNavigate?.("photography")}
          className="backdrop-blur-md border border-white/10 p-1.5 pb-4 shadow-xl rounded-sm transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 flex flex-col items-center cursor-pointer"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
        >
          <div
            className="w-12 h-12 flex items-center justify-center overflow-hidden border border-black/50"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}
          >
            <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white" />
          </div>
          <div className="absolute top-full mt-3 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap bg-black/60 border border-white/10 text-white/90 text-xs px-3 py-1.5 rounded-full font-mono backdrop-blur-md shadow-xl">
            Head to Photography Gardens
          </div>
        </button>
      </div>

      {/* Fullscreen Character Video */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div
          className="mt-24 w-full h-full max-w-[90vw] max-h-[90vh] md:max-w-[90vw] md:max-h-[90vh]"
          style={{
            // This mask fades the hard edges of the video to transparent without putting any color OVER the character!
            WebkitMaskImage: "radial-gradient(ellipse at center, black 50%, transparent 100%)",
            maskImage: "radial-gradient(ellipse at center, black 50%, transparent 100%)"
          }}
        >
          <CursorCharacter
            trackingMode="window"
            smoothing={0.20}
            actionRadius={0.10}
            stateMap={{
              center: 0.07,
              right: 0.799,
              rightBottomRight: 0.824,
              bottomRight: 0.849,
              bottomBottomRight: 0.875,
              down: 0.90,
              bottomBottomLeft: 0.10,
              bottomLeft: 0.299,
              leftBottomLeft: 0.349,
              left: 0.399,
              leftTopLeft: 0.433,
              topLeft: 0.466,
              topTopLeft: 0.55,
              up: 0.633,
              topTopRight: 0.683,
              topRight: 0.732,
              rightTopRight: 0.766,
            }}
          />
        </div>
      </div>

      {/* INTERACTIVE WORDS LAYER */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        {WORDS_DATA.map((item) => (
          <InteractiveWord key={item.word} {...item} />
        ))}
      </div>
    </div>
  );
}

function InteractiveWord({ word, sentence, x, y }: typeof WORDS_DATA[0]) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer pointer-events-auto"
      style={{ left: x, top: y }}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onClick={() => setIsActive(!isActive)}
    >
      {/* Invisible hit area expansion so it's easier to hover */}
      <div className="absolute inset-0 -m-8" />

      {/* The Word - Barely visible until hovered, then shimmers! */}
      <motion.h2
        animate={isActive ? {
          backgroundPosition: ["200% center", "-200% center"],
          scale: 1.05,
          opacity: 1
        } : {
          backgroundPosition: "200% center",
          scale: 1,
          opacity: 0.15
        }}
        transition={isActive ? {
          backgroundPosition: {
            duration: 2.5,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          },
          scale: { duration: 0.5 },
          opacity: { duration: 0.5 }
        } : {
          duration: 0.5
        }}
        className={`text-2xl md:text-3xl font-[family-name:var(--font-eternal)] tracking-wider relative z-10 bg-[length:200%_100%] bg-clip-text text-transparent
          ${isActive ? "bg-gradient-to-r from-white via-white/30 to-white" : "bg-gradient-to-r from-white via-white to-white"}`}
      >
        {word}
      </motion.h2>

      {/* The Sentence - Fades in and shimmers! */}
      <motion.div
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.5 }}
        className="absolute top-full mt-4 pointer-events-none"
      >
        <motion.p
          animate={isActive ? {
            backgroundPosition: ["200% center", "-200% center"],
          } : {
            backgroundPosition: "200% center",
          }}
          transition={isActive ? {
            duration: 2.5,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          } : {}}
          className={`w-56 md:w-64 text-center text-lg md:text-xl font-[family-name:var(--font-bienvenido)] leading-relaxed bg-[length:200%_100%] bg-clip-text text-transparent
            ${isActive ? "bg-gradient-to-r from-white via-neutral-300 to-white" : "bg-gradient-to-r from-white via-white to-white"}`}
        >
          {sentence}
        </motion.p>
      </motion.div>
    </div>
  );
}
