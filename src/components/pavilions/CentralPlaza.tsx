"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Cpu,
  Compass,
  Briefcase,
  Camera,
  Palette,
  Users,
  Award,
  Mail,
  ChevronRight
} from "lucide-react";

interface SignItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  subText: string;
}

interface CentralPlazaProps {
  onNavigate: (location: string) => void;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function CentralPlaza({ onNavigate }: CentralPlazaProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleFountainClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };

    setRipples((prev) => [...prev, newRipple]);

    // Auto remove ripple after animation finishes
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1600);
  };

  const signs: SignItem[] = [
    { id: "about", label: "Visitor Center", icon: <User className="w-4 h-4" />, color: "border-l-4 border-amber-600", subText: "About Me" },
    { id: "tech", label: "Technology Pavilion", icon: <Cpu className="w-4 h-4" />, color: "border-l-4 border-royal-blue", subText: "Skills & Stack" },
    { id: "projects", label: "Project Expedition", icon: <Compass className="w-4 h-4" />, color: "border-l-4 border-soft-emerald", subText: "Rides & Demos" },
    { id: "experience", label: "Experience Pavilion", icon: <Briefcase className="w-4 h-4" />, color: "border-l-4 border-warm-gold", subText: "Internships & Path" },
    { id: "photography", label: "Photography Gardens", icon: <Camera className="w-4 h-4" />, color: "border-l-4 border-teal-500", subText: "Nature Walks" },
    { id: "art", label: "Modern Art Museum", icon: <Palette className="w-4 h-4" />, color: "border-l-4 border-rose-400", subText: "Digital Canvas" },
    { id: "leadership", label: "Community Square", icon: <Users className="w-4 h-4" />, color: "border-l-4 border-purple-500", subText: "NSS & Initiatives" },
    { id: "achievements", label: "Hall of Achievements", icon: <Award className="w-4 h-4" />, color: "border-l-4 border-amber-500", subText: "Awards & Honors" },
    { id: "contact", label: "Grand Exit Station", icon: <Mail className="w-4 h-4" />, color: "border-l-4 border-stone-600", subText: "Contact & Resume" },
  ];

  return (
    <div className="relative w-full min-h-screen py-20 px-6 flex flex-col items-center justify-center bg-stone-cream font-sans bg-blueprint-grid overflow-hidden">

      {/* Background Attractions: Ferris Wheel and Roller Coaster */}
      {/* 1. Ferris Wheel (Left background) - Scaled Up */}
      <div className="absolute bottom-[18%] left-[4%] opacity-20 pointer-events-none select-none z-0 flex flex-col items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="w-150 h-150 rounded-full border border-dashed border-text-dark flex items-center justify-center relative"
        >
          {/* Central axle structure */}
          <div className="w-35 h-35 rounded-full bg-text-dark" />
          {/* Gondolas/Cabs - Translation scaled to 110px */}
          {[...Array(8)].map((_, idx) => {
            const angle = (idx * 360) / 8;
            return (
              <div
                key={idx}
                className="absolute w-4 h-4 bg-warm-gold border border-border-stone rounded-sm"
                style={{
                  transform: `rotate(${angle}deg) translate(110px) rotate(-${angle}deg)`,
                }}
              />
            );
          })}
        </motion.div>
        {/* Supporting stand */}
        <svg width="100" height="120" viewBox="0 0 40 60" fill="none" className="text-text-dark mt-[-4px]">
          <line x1="20" y1="0" x2="5" y2="60" stroke="currentColor" strokeWidth="1.5" />
          <line x1="20" y1="0" x2="35" y2="60" stroke="currentColor" strokeWidth="1.5" />
          <line x1="5" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* 2. Roller Coaster (Right background) - Scaled Up */}
      <div className="absolute bottom-[12%] right-[2%] opacity-15 pointer-events-none select-none z-0">
        <svg width="800" height="800" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Tracks path */}
          <path
            id="coaster-track"
            d="M 10 100 Q 50 20 90 70 T 170 50 T 230 90"
            fill="none"
            stroke="#2B2B2B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Support scaffolding struts */}
          <line x1="50" y1="58" x2="50" y2="100" stroke="#2B2B2B" strokeWidth="0.5" />
          <line x1="90" y1="70" x2="90" y2="100" stroke="#2B2B2B" strokeWidth="0.5" />
          <line x1="130" y1="55" x2="130" y2="100" stroke="#2B2B2B" strokeWidth="0.5" />
          <line x1="170" y1="50" x2="170" y2="100" stroke="#2B2B2B" strokeWidth="0.5" />
          <line x1="210" y1="78" x2="210" y2="100" stroke="#2B2B2B" strokeWidth="0.5" />

          {/* Passenger Cart riding track */}
          <rect width="10" height="6" rx="1.5" fill="#4F7DF3">
            <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#coaster-track" />
            </animateMotion>
          </rect>
        </svg>
      </div>

      {/* Floating Hot Air Balloon in background */}
      <div className="absolute top-[12%] right-[8%] opacity-30 pointer-events-none animate-balloon select-none z-0">
        <svg width="80" height="120" viewBox="0 0 60 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-warm-gold">
          <path d="M30 0C13.43 0 0 13.43 0 30C0 44.5 20 75 30 85C40 75 60 44.5 60 30C60 13.43 46.57 0 30 0Z" fill="currentColor" />
          <path d="M12 25C12 25 20 10 30 10C40 10 48 25 48 25" stroke="#FAF8F4" strokeWidth="2" />
          <rect x="27" y="86" width="6" height="4" fill="#8B5A2B" />
          <line x1="23" y1="78" x2="27" y2="86" stroke="#2B2B2B" strokeWidth="0.5" />
          <line x1="37" y1="78" x2="33" y2="86" stroke="#2B2B2B" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Drifting Ghibli Clouds */}
      <div className="absolute inset-x-0 top-[10%] h-40 overflow-hidden pointer-events-none select-none z-0">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute text-stone-300/25 font-serif italic text-sm tracking-wider"
        >
          ☁️ Soft Ghibli cloud drifting slowly
        </motion.div>
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute top-12 text-stone-300/15 font-serif italic text-xs tracking-wider"
        >
          ☁️ Whispering cirrus cloud floating by
        </motion.div>
      </div>

      {/* Falling Leaves Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -50, x: Math.random() * 800, rotate: 0 }}
            animate={{
              y: "110vh",
              x: `calc(${Math.random() * 800}px + 100px)`,
              rotate: 360
            }}
            transition={{
              duration: 12 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 3
            }}
            className="absolute text-soft-emerald/20 text-sm"
          >
            🍃
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl w-full text-center flex flex-col items-center space-y-8 z-10">
        <div className="space-y-3">
          <h2 className="text-3xl md:text-5xl font-serif text-text-dark">The Central Plaza</h2>
          <p className="text-sm text-text-muted max-w-md mx-auto leading-relaxed">
            Where would you like to travel next? Select a directional pathway from the park signpost to walk to that pavilion.
          </p>
        </div>

        {/* Interactive Fountain representation */}
        <div className="relative flex flex-col items-center group select-none">
          <div className="text-[10px] font-mono text-text-muted/65 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-royal-blue animate-pulse" /> The Plaza Fountain
          </div>
          {/* Stone fountain bowl */}
          <div
            onClick={handleFountainClick}
            className="relative w-40 h-10 bg-white border border-border-stone rounded-full shadow-xs flex items-center justify-center cursor-pointer hover:border-royal-blue/30 overflow-hidden"
          >
            {/* Water spray indicators */}
            <div className="flex gap-1 items-end h-4 mb-2">
              <span className="w-0.5 h-3 bg-royal-blue/30 rounded-full animate-pulse" />
              <span className="w-0.5 h-5 bg-royal-blue/25 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
              <span className="w-0.5 h-4 bg-royal-blue/30 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
            </div>
            <span className="absolute bottom-1 text-[8px] font-mono text-text-muted tracking-widest">TAP FOR RIPPLES</span>

            {/* Render ripples using React and Framer Motion */}
            <AnimatePresence>
              {ripples.map((rip) => (
                <motion.span
                  key={rip.id}
                  className="absolute border border-royal-blue/40 rounded-full pointer-events-none"
                  style={{
                    left: rip.x,
                    top: rip.y,
                    width: 30,
                    height: 30,
                    marginLeft: -15,
                    marginTop: -15,
                  }}
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* The Hub Signpost Structure */}
        <div className="relative flex flex-col items-center w-full max-w-xl py-4">
          {/* Main vertical wooden pillar */}
          <div className="w-6 h-full absolute top-0 bg-amber-900/10 border-x border-amber-900/15 pointer-events-none flex flex-col items-center justify-between rounded-full">
            <div className="w-8 h-8 rounded-full bg-amber-800/20 border border-amber-850 mt-[-8px] flex items-center justify-center text-[10px] text-warm-gold font-bold">★</div>
            <div className="w-8 h-8 rounded-full bg-amber-800/20 border border-amber-850 mb-[-8px]" />
          </div>

          {/* Wooden sign blocks */}
          <div className="w-full flex flex-col gap-6 py-6 items-center">
            {signs.map((sign, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={sign.id}
                  onClick={() => onNavigate(sign.id)}
                  className={`relative flex items-center justify-center w-[90%] sm:w-[80%] cursor-pointer group select-none`}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Decorative Chain links holding sign panels */}
                  <div className="absolute top-[-10px] left-[30%] flex flex-col gap-0.5">
                    <div className="w-1 h-3 bg-amber-800/40 rounded-full" />
                  </div>
                  <div className="absolute top-[-10px] right-[30%] flex flex-col gap-0.5">
                    <div className="w-1 h-3 bg-amber-800/40 rounded-full" />
                  </div>

                  {/* Sign Card Panel */}
                  <div className={`w-full py-4 px-6 rounded-lg border border-border-stone bg-white/95 shadow-sm flex items-center justify-between transition-all group-hover:shadow-md group-hover:border-royal-blue/30 group-hover:bg-white animate-sign-sway ${sign.color}`}
                    style={{ animationDelay: `${index * 0.4}s` }}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-lg bg-stone-cream text-text-muted group-hover:text-royal-blue group-hover:bg-royal-blue/5 transition-colors">
                        {sign.icon}
                      </div>
                      <div className="text-left">
                        <h3 className="font-serif text-base text-text-dark font-semibold group-hover:text-royal-blue transition-colors">
                          {sign.label}
                        </h3>
                        <p className="text-[10px] uppercase font-mono text-text-muted tracking-wider">
                          {sign.subText}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-mono text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Travel</span>
                      <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
