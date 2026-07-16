"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function DroneAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the hero section to control the drone movement
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Drone path SVG path data
  // Curves smoothly across a 1200x400 coordinate space
  const pathD = "M 0 150 C 300 50, 450 350, 750 200 C 950 100, 1050 300, 1400 120";

  // Translate scroll position to drone travel percentage (from 0% to 100%)
  const droneProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  // Transform for path drawing progress
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-10 opacity-60"
    >
      {/* Background SVG Grid and Drone Paths */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1400 400" preserveAspectRatio="none">
        {/* The planned/detected path (faded blue line) */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(59, 130, 246, 0.15)"
          strokeWidth="3"
          strokeDasharray="6 6"
        />

        {/* The active/scanned path (drawn on scroll) */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#blue-gradient)"
          strokeWidth="3.5"
          style={{ pathLength }}
          strokeLinecap="round"
        />

        {/* Bounding box scan markers along the path */}
        <defs>
          <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          
          <radialGradient id="scan-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(34, 197, 94, 0.4)" />
            <stop offset="60%" stopColor="rgba(59, 130, 246, 0.1)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>
        </defs>
      </svg>

      {/* Floating/Moving Drone with Scanning Beam */}
      <motion.div
        className="absolute w-16 h-16 origin-center"
        style={{
          left: 0,
          top: 0,
          offsetPath: `path('${pathD}')`,
          offsetDistance: droneProgress,
          offsetRotate: "auto 90deg",
        }}
      >
        {/* Scanning Light Cone (CV Vision) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-48 h-48 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/20 via-blue-500/5 to-transparent blur-md transform origin-top rotate-[270deg] pointer-events-none" />

        {/* Dynamic target lock box (Simulating Computer Vision Bounding Box) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-emerald-500/40 rounded animate-pulse">
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-emerald-400" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-emerald-400" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-emerald-400" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-emerald-400" />
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-emerald-500/30 animate-scan-line" />
        </div>

        {/* The Drone SVG Graphic */}
        <div className="relative w-full h-full flex items-center justify-center text-electric-blue drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-10 h-10 rotate-[90deg]"
          >
            {/* Custom Drone/Quadcopter Design */}
            <path d="M12 2v20M2 12h20" strokeDasharray="1 3" />
            <circle cx="12" cy="12" r="3" fill="#09090B" stroke="currentColor" strokeWidth="2" />
            
            {/* Propellers */}
            <path d="M3 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="#22C55E" />
            <path d="M21 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="#22C55E" />
            <path d="M12 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="#3B82F6" />
            <path d="M12 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="#3B82F6" />
            
            {/* Core chassis */}
            <path d="m8 8 8 8M8 16l8-8" strokeWidth="2" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
