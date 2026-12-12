"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  X,
  Compass,
  Train,
  MapPin,
  Sparkles
} from "lucide-react";

interface MapZone {
  id: string;
  name: string;
  subLabel: string;
  icon: string;
  category: string;
  description: string;
  xPercent: number; // Center percentage on Map.png
  yPercent: number;
  popupPosition?: "top" | "bottom";
}

interface MonorailHubProps {
  initialStage?: "closed" | "interior";
  onEnter?: () => void;
  onNavigate: (location: string) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const MAP_ZONES: MapZone[] = [
  {
    id: "photography",
    name: "Photography Gardens",
    subLabel: "Through My Lens",
    icon: "📷",
    category: "Visuals",
    description: "Stroll through tranquil zen water gardens, blooming cherry blossoms, and golden-hour mountain vistas.",
    xPercent: 48.5,
    yPercent: 27.5,
    popupPosition: "top"
  },
  {
    id: "about",
    name: "Visitor Center",
    subLabel: "About Me",
    icon: "🪟",
    category: "Origins",
    description: "Discover Daanish's background, design philosophy, and core architectural engineering principles.",
    xPercent: 23.5,
    yPercent: 38.0,
    popupPosition: "top"
  },
  {
    id: "projects",
    name: "Project Expedition",
    subLabel: "My Projects",
    icon: "🗺️",
    category: "Engineering",
    description: "Board the high-tech expedition showcasing interactive AI systems, production apps, and creative builds.",
    xPercent: 77.0,
    yPercent: 41.5,
    popupPosition: "top"
  },
  {
    id: "art",
    name: "Art Museum",
    subLabel: "An Artist's Way",
    icon: "🎨",
    category: "Aesthetics",
    description: "Explore generative artworks, digital canvases, sketches, and visual storytelling collections.",
    xPercent: 19.5,
    yPercent: 72.5,
    popupPosition: "bottom"
  },
  {
    id: "leadership",
    name: "Community Service",
    subLabel: "Leadership & Impact",
    icon: "🌿",
    category: "Community",
    description: "Learn about NSS leadership initiatives, community outreach programs, and social impact projects.",
    xPercent: 47.5,
    yPercent: 84.0,
    popupPosition: "bottom"
  },
  {
    id: "experience",
    name: "The Academy",
    subLabel: "Experience & Research",
    icon: "🏛️",
    category: "Academic Pavilion",
    description: "Enter grand stone academic halls and interactive research chambers exploring IIT Delhi IoT, computer vision, and autonomous driving.",
    xPercent: 78.5,
    yPercent: 74.0,
    popupPosition: "bottom"
  },
  {
    id: "contact",
    name: "Grand Terminal",
    subLabel: "Contact & Resume",
    icon: "📍",
    category: "Concourse",
    description: "Central transit concourse with direct correspondence, resume downloads, and collaboration opportunities.",
    xPercent: 50.0,
    yPercent: 51.5,
    popupPosition: "top"
  }
];

export default function MonorailHub({
  initialStage = "closed",
  onEnter,
  onNavigate,
  soundEnabled,
  toggleSound
}: MonorailHubProps) {
  // Page 1 Stages: "closed" -> "doors_opening" -> "zooming" -> "interior"
  const [gatewayStage, setGatewayStage] = useState<"closed" | "doors_opening" | "zooming" | "interior">(initialStage);
  const [mapOpen, setMapOpen] = useState(false);
  const [hoveredZone, setHoveredZone] = useState<MapZone | null>(null);
  const [isHoveringCenterButton, setIsHoveringCenterButton] = useState(false);
  const [isTraveling, setIsTraveling] = useState(false);
  const [transitStation, setTransitStation] = useState<MapZone | null>(null);
  const [isHoveringMedallion, setIsHoveringMedallion] = useState(false);

  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  const addTimer = (fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timerRefs.current.push(t);
    return t;
  };

  // Sync if initialStage changes (e.g. returning from another pavilion page)
  useEffect(() => {
    if (initialStage === "interior") {
      setGatewayStage("interior");
    }
  }, [initialStage]);

  // Preload all high-res assets on mount for instant zero-lag transitions
  useEffect(() => {
    const preloads = [
      "/images/door_close_clean.png",
      "/images/door_open_clean.png",
      "/images/monorail_interior_clean.jpg",
      "/images/Map.png"
    ];
    preloads.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => {
      timerRefs.current.forEach(clearTimeout);
    };
  }, []);

  // Handle clicking the glowing DJ medallion on Page 1: Slow cinematic door open & camera push
  const handleMedallionClick = () => {
    if (gatewayStage !== "closed") return;

    // Step 1: Doors smoothly glide open
    setGatewayStage("doors_opening");

    // Step 2: Hold open view so user sees the wide open doorway, then forward glide push
    addTimer(() => {
      setGatewayStage("zooming");
    }, 2600);

    // Step 3: Fully settle inside the seated carriage interior
    addTimer(() => {
      setGatewayStage("interior");
      onEnter?.();
    }, 5100);
  };

  // Handle selecting a destination from the Illustrated Park Map
  const handleDestinationSelect = (zone: MapZone) => {
    setMapOpen(false);
    setTransitStation(zone);
    setIsTraveling(true);

    addTimer(() => {
      onNavigate(zone.id);
    }, 2800);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden select-none bg-[#0B0907] text-white">

      {/* ══════════════════════════════════════════════════════════════════
          PAGE 1: GATEWAY ENTRANCE (Slow Cinematic Transition)
          ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {gatewayStage !== "interior" && (
          <motion.div
            key="gateway-viewport"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0 z-30 overflow-hidden"
          >
            {/* Camera Zoom Container anchored precisely at central doorway vanishing point (49.65% 59.67%) */}
            <motion.div
              className="relative w-full h-full"
              style={{
                transformOrigin: "49.65% 59.67%"
              }}
              animate={{
                scale: gatewayStage === "zooming" ? 2.8 : 1,
                opacity: gatewayStage === "zooming" ? [1, 1, 0.85, 0] : 1
              }}
              transition={{
                duration: gatewayStage === "zooming" ? 3.5 : 0.6,
                times: [0, 0.4, 0.75, 1],
                ease: [0.25, 1, 0.5, 1]
              }}
            >
              {/* Layer 1: Closed Doors Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-[2500ms] ease-in-out"
                style={{
                  backgroundImage: `url('/images/door_close_clean.png')`,
                  opacity: gatewayStage === "closed" ? 1 : 0
                }}
              />

              {/* Layer 2: Open Doors Image (Identical scene, doors open wide revealing corridor) */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-[2500ms] ease-in-out"
                style={{
                  backgroundImage: `url('/images/door_open_clean.png')`,
                  // Increased transform scale to crop the image further for perfect alignment
                  transform: "scale(1.06)",
                  opacity: gatewayStage === "closed" ? 0 : 1
                }}
              />

              {/* Ethereal Golden Light Bloom when walking through doorway threshold */}
              {gatewayStage === "zooming" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.35, 0.9, 1] }}
                  transition={{ duration: 2.5, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }}
                  className="absolute inset-0 pointer-events-none z-20 bg-radial from-[#FFF9ED] via-[#FFDFA3]/45 to-transparent"
                />
              )}

              {/* ── PIXEL-PERFECT SVG OVERLAY (viewBox: 1536 x 1024) ── */}
              {gatewayStage === "closed" && (
                <svg
                  viewBox="0 0 1536 1024"
                  preserveAspectRatio="xMidYMid slice"
                  className="absolute inset-0 w-full h-full pointer-events-none z-40"
                >
                  <defs>
                    <filter id="medallionGlowFilter" x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur1" />
                      <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
                      <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="blur3" />
                      <feMerge>
                        <feMergeNode in="blur3" />
                        <feMergeNode in="blur2" />
                        <feMergeNode in="blur1" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Interactive Medallion Trigger at Exact Coordinates: cx=762.5, cy=611, radius=36.5 */}
                  <g
                    className="cursor-pointer pointer-events-auto"
                    onClick={handleMedallionClick}
                    onMouseEnter={() => setIsHoveringMedallion(true)}
                    onMouseLeave={() => setIsHoveringMedallion(false)}
                  >
                    {/* Expanding Beacon Ripple 1 */}
                    <motion.circle
                      cx="762.5"
                      cy="611"
                      fill="none"
                      stroke="#E5A84D"
                      strokeWidth="1.5"
                      animate={{
                        r: [36.5, 64],
                        opacity: [0.75, 0]
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />

                    {/* Expanding Beacon Ripple 2 (Offset) */}
                    <motion.circle
                      cx="762.5"
                      cy="611"
                      fill="none"
                      stroke="#E5A84D"
                      strokeWidth="1.2"
                      animate={{
                        r: [36.5, 82],
                        opacity: [0.6, 0]
                      }}
                      transition={{
                        duration: 2.5,
                        delay: 1.25,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />

                    {/* Primary Multi-Layer Breathing Glow Halo around DJ medallion */}
                    <motion.circle
                      cx="762.5"
                      cy="611"
                      r={isHoveringMedallion ? 38.5 : 36.8}
                      fill="none"
                      stroke="#FFDF85"
                      strokeWidth={isHoveringMedallion ? 3.2 : 2}
                      filter="url(#medallionGlowFilter)"
                      animate={{
                        opacity: isHoveringMedallion ? [0.95, 1, 0.95] : [0.55, 0.95, 0.55],
                        strokeWidth: isHoveringMedallion ? 3.2 : [1.8, 2.8, 1.8]
                      }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Subtle Internal Shimmer Glass Highlight */}
                    <circle
                      cx="762.5"
                      cy="611"
                      r="36.5"
                      fill="rgba(229,168,77,0.06)"
                      className="transition-opacity duration-300"
                      style={{ opacity: isHoveringMedallion ? 0.35 : 0.15 }}
                    />

                    {/* Transparent Clickable Hit-Target */}
                    <circle
                      cx="762.5"
                      cy="611"
                      r="46"
                      fill="transparent"
                      className="cursor-pointer"
                    />
                  </g>
                </svg>
              )}
            </motion.div>

            {/* Top Bar: Volume Control */}
            <header className="absolute top-6 right-6 md:top-10 md:right-10 z-50 flex items-center">
              <button
                onClick={toggleSound}
                className="p-3 rounded-full backdrop-blur-md bg-black/40 border border-white/20 hover:border-[#E5A84D]/70 text-white/80 hover:text-[#E5A84D] transition-all cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
                title={soundEnabled ? "Mute Ambient Synth" : "Enable Ambient Synth"}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#E5A84D] animate-pulse" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
            </header>

            {/* ── BOTTOM DYNAMIC STATUS TEXT (On Limestone Floor Space) ── */}
            <footer className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-0 right-0 z-40 flex justify-center pointer-events-none px-4">
              <AnimatePresence mode="wait">
                {gatewayStage === "doors_opening" || gatewayStage === "zooming" ? (
                  <motion.div
                    key="entering-text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 px-7 py-2.5 rounded-full backdrop-blur-md bg-black/55 border border-[#E5A84D]/50 shadow-2xl"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#E5A84D] animate-ping" />
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#FDFBF7] font-medium">
                      ENTERING THE MONORAIL...
                    </span>
                  </motion.div>
                ) : isHoveringMedallion ? (
                  <motion.div
                    key="hover-text"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center gap-2.5 px-5 py-1.5 rounded-full backdrop-blur-md bg-black/40 border border-white/20 shadow-lg"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#E5A84D]" />
                    <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.28em] text-[#F5EFE0] font-light">
                      CLICK TO EMBARK ON THIS JOURNEY
                    </span>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ══════════════════════════════════════════════════════════════════
          PAGE 2 / 3: ULTRA-PREMIUM MONORAIL CARRIAGE INTERIOR HUB
          ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {gatewayStage === "interior" && (
          <motion.div
            key="interior-page"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col justify-between p-6 md:p-10"
          >
            {/* Background: Photorealistic Clean Monorail Interior with gentle idle drift */}
            <motion.div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/images/monorail_interior_clean.jpg')`,
              }}
              initial={{ scale: 1.03 }}
              animate={{
                scale: isTraveling ? [1, 1.06, 1.12] : [1, 1.012, 1],
              }}
              transition={{
                scale: isTraveling
                  ? { duration: 2.8, ease: [0.25, 1, 0.5, 1] }
                  : { duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
              }}
            />

            {/* Subtle Atmospheric Sunset Light Bloom & Vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `
                  radial-gradient(ellipse at 50% 50%, rgba(255,225,180,0.08) 0%, transparent 70%),
                  radial-gradient(circle at 80% 40%, rgba(255,180,120,0.1) 0%, transparent 60%),
                  linear-gradient(to bottom, rgba(15,12,10,0.25) 0%, transparent 35%, transparent 65%, rgba(10,8,6,0.45) 100%)
                `
              }}
            />

            {/* High-Speed Motion Blur Overlay during Transit */}
            <AnimatePresence>
              {isTraveling && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 pointer-events-none z-30"
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(90deg, rgba(255,230,190,0.12) 0%, transparent 50%, rgba(255,230,190,0.12) 100%)",
                      filter: "blur(4px)"
                    }}
                  />
                  {/* White/Gold flash near arrival */}
                  <motion.div
                    className="absolute inset-0 bg-[#FDFBF7]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0, 0.4, 0.95] }}
                    transition={{ duration: 2.8, times: [0, 0.6, 0.85, 1], ease: "easeInOut" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cinematic Announcement HUD (During Transit) */}
            <AnimatePresence>
              {isTraveling && transitStation && (
                <motion.div
                  initial={{ opacity: 0, y: -40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute top-8 left-0 right-0 z-40 flex justify-center items-center pointer-events-none px-4"
                >
                  <div className="backdrop-blur-xl bg-black/60 border border-white/20 px-8 py-4 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#E5A84D] animate-ping" />
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] uppercase font-mono tracking-[0.3em] text-[#E5A84D]">
                        Next Station Arrival
                      </span>
                      <span className="font-serif text-base tracking-wider text-white font-medium">
                        {transitStation.icon} {transitStation.name}
                      </span>
                    </div>
                    <div className="h-6 w-[1px] bg-white/20 mx-1" />
                    <span className="text-[10px] font-mono tracking-widest text-white/70 uppercase">
                      {transitStation.subLabel}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── TOP BAR (Map on top-left, Volume on top-right) ── */}
            <header className={`relative z-20 w-full flex items-center justify-between transition-opacity duration-500 ${isTraveling ? "opacity-20 pointer-events-none" : "opacity-100"}`}>
              <button
                onClick={() => setMapOpen(true)}
                className="p-3 sm:px-5 sm:py-2.5 rounded-full backdrop-blur-md bg-black/35 border border-white/20 hover:border-[#E5A84D]/60 text-white/80 hover:text-white transition-all cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center gap-2"
                title="View Park Map"
              >
                <MapPin className="w-4 h-4 text-[#E5A84D]" />
                <span className="hidden sm:inline font-sans text-xs tracking-[0.15em] uppercase font-medium text-white/90">
                  Park Map
                </span>
              </button>

              <button
                onClick={toggleSound}
                className="p-3 rounded-full backdrop-blur-md bg-black/35 border border-white/20 hover:border-[#E5A84D]/60 text-white/80 hover:text-[#E5A84D] transition-all cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                title={soundEnabled ? "Mute Ambient Synth" : "Enable Ambient Synth"}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#E5A84D] animate-pulse" />
                ) : (
                  <VolumeX className="w-4 h-4 text-white/60" />
                )}
              </button>
            </header>

            {/* ── CENTER AISLE HERO: "DAANISH JAIN" + REFINED GLASS EXPLORE PARK MAP BUTTON ── */}
            <div className={`flex-1 flex flex-col items-center justify-center text-center my-auto transition-opacity duration-500 ${isTraveling ? "opacity-20 pointer-events-none" : "opacity-100"}`}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                {/* Main Name Title */}
                <h1
                  className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.2em] md:tracking-[0.26em] text-white font-normal uppercase pl-[0.2em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                  style={{
                    fontFamily: "var(--font-playfair, Georgia, serif)",
                    textShadow: "0 2px 30px rgba(0,0,0,0.5), 0 0 60px rgba(255,230,180,0.15)"
                  }}
                >
                  DAANISH JAIN
                </h1>

                {/* Subtitle */}
                <p className="mt-3 md:mt-4 text-[10px] sm:text-xs md:text-sm font-sans uppercase font-light text-[#F5F2EB] tracking-[0.32em] pl-[0.32em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                  ENGINEERING &bull; DESIGN &bull; EXPERIENCE
                </p>

                {/* ── ABOUT ME BUTTON (Replaced Map Button) ── */}
                <motion.div
                  className="mt-7 sm:mt-8 flex flex-col items-center relative"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                >
                  <motion.button
                    onClick={() => {
                      const aboutZone = MAP_ZONES.find(z => z.id === "about");
                      if (aboutZone) handleDestinationSelect(aboutZone);
                    }}
                    onMouseEnter={() => setIsHoveringCenterButton(true)}
                    onMouseLeave={() => setIsHoveringCenterButton(false)}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.18)",
                      borderColor: "rgba(229, 168, 77, 0.9)",
                      boxShadow: "0 0 35px rgba(229,168,77,0.6), 0 8px 30px rgba(0,0,0,0.4)"
                    }}
                    whileTap={{ scale: 0.96 }}
                    animate={{
                      boxShadow: [
                        "0 0 15px rgba(229,168,77,0.3), 0 6px 20px rgba(0,0,0,0.4)",
                        "0 0 35px rgba(229,168,77,0.65), 0 8px 26px rgba(0,0,0,0.5)",
                        "0 0 15px rgba(229,168,77,0.3), 0 6px 20px rgba(0,0,0,0.4)"
                      ],
                      borderColor: [
                        "rgba(255,255,255,0.35)",
                        "rgba(229,168,77,0.75)",
                        "rgba(255,255,255,0.35)"
                      ]
                    }}
                    transition={{
                      boxShadow: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
                      borderColor: { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="group relative px-6 sm:px-8 py-2.5 sm:py-3 rounded-full backdrop-blur-2xl bg-white/10 border text-white font-sans text-xs sm:text-[13px] tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer flex items-center gap-2.5 shadow-xl"
                  >
                    <div className="p-1 rounded-full bg-[#E5A84D]/25 text-[#E5A84D] group-hover:bg-[#E5A84D] group-hover:text-black transition-colors duration-300">
                      <Compass className="w-3.5 h-3.5" />
                    </div>

                    <span className="font-semibold text-white tracking-[0.2em] group-hover:text-[#FFF5DC] transition-colors drop-shadow-sm">
                      ABOUT ME
                    </span>

                    <div className="w-1.5 h-1.5 rounded-full bg-[#E5A84D] animate-ping" />
                  </motion.button>

                  {/* Subtitle appears ONLY when hovering over the button */}
                  <AnimatePresence>
                    {isHoveringCenterButton && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.25 }}
                        className="absolute top-full mt-2.5 whitespace-nowrap font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-[#E5A84D] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                      >
                        Go to About Me Section
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom Footer */}
            <footer className="relative z-20 w-full flex justify-center pb-2">
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-white/40">
                Daanish Land Express &bull; Scandinavian Luxury Monorail
              </span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ══════════════════════════════════════════════════════════════════
          PAGE 3 / MODAL: ILLUSTRATED PARK MAP (From Map.png with Pop-up Clouds)
          ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 backdrop-blur-xl bg-black/65 font-sans"
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-6xl max-h-[94vh] flex flex-col items-center justify-center rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.9)] border border-white/20 bg-[#0E0C09]/90"
            >
              {/* Close Button */}
              <button
                onClick={() => setMapOpen(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer border border-white/20 shadow-lg"
                title="Close Map"
              >
                <X className="w-5 h-5" />
              </button>

              {/* ── MAP CONTAINER (Preserves Map.png Aspect Ratio 1536x1024) ── */}
              <div className="relative w-full aspect-[1536/1024] max-h-[88vh] overflow-hidden flex items-center justify-center select-none">

                {/* The Map Background Image */}
                <div
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none"
                  style={{
                    backgroundImage: `url('/images/Map.png')`
                  }}
                />

                {/* ── INTERACTIVE HOTSPOTS & CLOUD POPUPS FOR EACH ZONE ── */}
                {MAP_ZONES.map((zone) => {
                  const isHovered = hoveredZone?.id === zone.id;

                  return (
                    <div
                      key={zone.id}
                      className="absolute"
                      style={{
                        left: `${zone.xPercent}%`,
                        top: `${zone.yPercent}%`,
                        transform: "translate(-50%, -50%)",
                        zIndex: isHovered ? 40 : 20
                      }}
                    >
                      {/* Interactive Trigger Button / Beacon on the Island */}
                      <button
                        onClick={() => handleDestinationSelect(zone)}
                        onMouseEnter={() => setHoveredZone(zone)}
                        onMouseLeave={() => setHoveredZone(null)}
                        className="group relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
                        aria-label={`Select ${zone.name}`}
                      >
                        {/* Outer Glow Halo on Hover */}
                        <div className="absolute inset-0 rounded-full bg-[#E5A84D]/15 scale-125 opacity-0 group-hover:opacity-100 transition-all duration-300 blur-md pointer-events-none" />

                        {/* Pulsing Beacon Ring */}
                        <motion.div
                          animate={{
                            scale: [1, 1.4, 1.8],
                            opacity: [0.8, 0.3, 0]
                          }}
                          transition={{
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeOut"
                          }}
                          className="absolute inset-2 sm:inset-3 rounded-full border-2 border-[#E5A84D]/60 pointer-events-none"
                        />

                        {/* Central Beacon Pin Dot */}
                        <div className="relative w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-tr from-[#C89230] to-[#FFE088] border-2 border-white shadow-[0_0_15px_rgba(229,168,77,0.9)] group-hover:scale-125 transition-transform duration-300 flex items-center justify-center">
                          <div className="w-1 h-1 rounded-full bg-white" />
                        </div>
                      </button>

                      {/* ── FLOATING POP-UP CLOUD / DESCRIPTION BUBBLE ── */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: zone.popupPosition === "bottom" ? -10 : 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: zone.popupPosition === "bottom" ? -10 : 10 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            onClick={() => handleDestinationSelect(zone)}
                            className={`absolute left-1/2 -translate-x-1/2 cursor-pointer pointer-events-auto w-64 sm:w-72 md:w-80 p-4 rounded-2xl backdrop-blur-2xl bg-[#14110C]/95 border border-[#E5A84D]/60 shadow-[0_16px_50px_rgba(0,0,0,0.85)] text-left ${zone.popupPosition === "bottom"
                                ? "top-full mt-2"
                                : "bottom-full mb-2"
                              }`}
                          >
                            {/* Cloud Pointer Arrow Tail */}
                            <div
                              className={`absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-[#14110C] border-[#E5A84D]/60 rotate-45 ${zone.popupPosition === "bottom"
                                  ? "-top-1.5 border-t border-l"
                                  : "-bottom-1.5 border-b border-r"
                                }`}
                            />

                            {/* Header: Icon, Name & Category */}
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <div className="flex items-center gap-2">
                                <span className="text-xl p-1.5 rounded-lg bg-white/10 border border-white/15">
                                  {zone.icon}
                                </span>
                                <div>
                                  <h3 className="font-serif text-sm sm:text-base font-semibold text-white tracking-wide leading-tight">
                                    {zone.name}
                                  </h3>
                                  <span className="font-mono text-[9px] sm:text-[10px] text-white/60 tracking-wider">
                                    {zone.subLabel}
                                  </span>
                                </div>
                              </div>
                              <span className="text-[8.5px] uppercase font-mono tracking-widest text-[#E5A84D] px-2 py-0.5 rounded-full bg-[#E5A84D]/15 border border-[#E5A84D]/30">
                                {zone.category}
                              </span>
                            </div>

                            {/* Ride Description */}
                            <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed mt-2 line-clamp-2">
                              {zone.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Instructions Bar */}
              <div className="w-full py-2.5 px-6 border-t border-white/10 bg-black/40 flex items-center justify-between text-xs text-white/60">
                <div className="flex items-center gap-2">
                  <Train className="w-3.5 h-3.5 text-[#E5A84D]" />
                  <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/70">
                    Hover over any island zone to view description &bull; Click to board the express
                  </span>
                </div>
                <button
                  onClick={() => setMapOpen(false)}
                  className="font-mono text-[9px] uppercase tracking-widest text-white/70 hover:text-white cursor-pointer"
                >
                  Return to Carriage View
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
