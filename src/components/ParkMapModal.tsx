"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Train } from "lucide-react";

export interface MapZone {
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

export const MAP_ZONES: MapZone[] = [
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

interface ParkMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (zone: MapZone) => void;
  returnLabel?: string;
}

export default function ParkMapModal({ isOpen, onClose, onNavigate, returnLabel = "Return to Carriage View" }: ParkMapModalProps) {
  const [hoveredZone, setHoveredZone] = useState<MapZone | null>(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 backdrop-blur-xl bg-black/65 font-sans"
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
              onClick={onClose}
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
                style={{ backgroundImage: `url('/images/Map.png')` }}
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
                      onClick={() => onNavigate(zone)}
                      onMouseEnter={() => setHoveredZone(zone)}
                      onMouseLeave={() => setHoveredZone(null)}
                      className="group relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
                      aria-label={`Select ${zone.name}`}
                    >
                      {/* Outer Glow Halo on Hover */}
                      <div className="absolute inset-0 rounded-full bg-[#E5A84D]/15 scale-125 opacity-0 group-hover:opacity-100 transition-all duration-300 blur-md pointer-events-none" />

                      {/* Pulsing Beacon Ring */}
                      <motion.div
                        animate={{ scale: [1, 1.4, 1.8], opacity: [0.8, 0.3, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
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
                          onClick={() => onNavigate(zone)}
                          className={`absolute left-1/2 -translate-x-1/2 cursor-pointer pointer-events-auto w-64 sm:w-72 md:w-80 p-4 rounded-2xl backdrop-blur-2xl bg-[#14110C]/95 border border-[#E5A84D]/60 shadow-[0_16px_50px_rgba(0,0,0,0.85)] text-left ${zone.popupPosition === "bottom" ? "top-full mt-2" : "bottom-full mb-2"}`}
                        >
                          <div
                            className={`absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-[#14110C] border-[#E5A84D]/60 rotate-45 ${zone.popupPosition === "bottom" ? "-top-1.5 border-t border-l" : "-bottom-1.5 border-b border-r"}`}
                          />
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xl p-1.5 rounded-lg bg-white/10 border border-white/15">{zone.icon}</span>
                              <div>
                                <h3 className="font-serif text-sm sm:text-base font-semibold text-white tracking-wide leading-tight">{zone.name}</h3>
                                <span className="font-mono text-[9px] sm:text-[10px] text-white/60 tracking-wider">{zone.subLabel}</span>
                              </div>
                            </div>
                            <span className="text-[8.5px] uppercase font-mono tracking-widest text-[#E5A84D] px-2 py-0.5 rounded-full bg-[#E5A84D]/15 border border-[#E5A84D]/30">{zone.category}</span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed mt-2 line-clamp-2">{zone.description}</p>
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
                  Hover over any island zone to view description &bull; Click to select destination
                </span>
              </div>
              <button onClick={onClose} className="font-mono text-[9px] uppercase tracking-widest text-white/70 hover:text-white cursor-pointer">
                {returnLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
