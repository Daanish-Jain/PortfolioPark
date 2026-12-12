"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Eye, Sparkles, ArrowRight, Layers, Maximize2, X, Train, BookOpen, Cpu, Car, Trees, Landmark } from "lucide-react";

interface Hotspot {
  id: string;
  name: string;
  subtitle: string;
  category: "Entrance" | "Hall" | "Research" | "Library" | "Reflection" | "Transit";
  x: number; // percentage from left
  y: number; // percentage from top
  icon: any;
  targetRoom: "arrival" | "grand-hall" | "research-chamber" | "reflective-room" | "library" | "courtyard";
  targetExhibitIndex?: number;
  description: string;
  keyFeatures: string[];
}

const ACADEMY_HOTSPOTS: Hotspot[] = [
  {
    id: "entrance",
    name: "Main Entrance Arch",
    subtitle: "Monorail Approach & Stone Promenade",
    category: "Entrance",
    x: 22.5,
    y: 78.0,
    icon: Landmark,
    targetRoom: "arrival",
    description: "The grand stone gateway where visitors arrive from the Daanish Land Express, walking down a sunlit stone promenade past carved gothic pinnacles.",
    keyFeatures: ["Gothic archway with brass Academy plaque", "Stone paved arrival promenade", "Ivy-covered sandstone columns"]
  },
  {
    id: "grand_hall",
    name: "The Grand Hall",
    subtitle: "Central Rotunda & Double Oak Staircase",
    category: "Hall",
    x: 31.0,
    y: 45.0,
    icon: Compass,
    targetRoom: "grand-hall",
    description: "The soaring central rotunda featuring monumental stained glass gothic windows, a double oak staircase leading to the mezzanine, and long research study tables.",
    keyFeatures: ["Double carved oak staircase", "Towering stained glass windows with light shafts", "Central 'My Professional Journey' dedication monument"]
  },
  {
    id: "corridor",
    name: "Sunlit Cloister Corridor",
    subtitle: "Connecting Galleried Arches",
    category: "Hall",
    x: 52.0,
    y: 76.0,
    icon: Layers,
    targetRoom: "grand-hall",
    description: "Ribbed timber ceiling corridor connecting all major chambers, lined with brass direction signs ('RESEARCH LAB →', 'ACADEMY DIRECTORY') and courtyard-facing windows.",
    keyFeatures: ["Hanging glass lantern chandeliers", "Forest-green patterned runner carpet", "Engraved brass wing directory"]
  },
  {
    id: "library",
    name: "The Academy Library",
    subtitle: "East Wing Reading Alcove",
    category: "Library",
    x: 44.5,
    y: 69.0,
    icon: BookOpen,
    targetRoom: "library",
    description: "Floor-to-ceiling oak bookshelves housing leather-bound volumes on Artificial Intelligence, Computer Vision, Edge Systems, and Software Architecture.",
    keyFeatures: ["Interactive topic tomes", "Warm brass reading lamps", "Private study alcoves"]
  },
  {
    id: "research_chamber",
    name: "The Research Chamber",
    subtitle: "Visual Focal Point // IIT Delhi Lab",
    category: "Research",
    x: 55.0,
    y: 48.0,
    icon: Cpu,
    targetRoom: "research-chamber",
    targetExhibitIndex: 0,
    description: "The central core exhibition of the attraction. A high-tech research facility embedded into stone walls, showcasing Daanish's IoT Research Internship at IIT Delhi.",
    keyFeatures: ["Dual-monitor telemetry workstations", "Researcher oak desk with leather journal", "Whiteboards with visual odometry equations"]
  },
  {
    id: "carla_sim",
    name: "CARLA Simulation Wall",
    subtitle: "Autonomous Driving Interactive Exhibit",
    category: "Research",
    x: 49.0,
    y: 40.0,
    icon: Car,
    targetRoom: "research-chamber",
    targetExhibitIndex: 1,
    description: "An ultra-wide research screen embedded directly in the limestone wall, displaying real-time CARLA road simulation, semantic segmentation, and LiDAR point clouds.",
    keyFeatures: ["Live multi-view camera HUD & BEV", "Scenario toggles (Solar Glare, Rain)", "ROS 2 trajectory steering feedback"]
  },
  {
    id: "archive",
    name: "Research Archive",
    subtitle: "Upper Archival Filing Chamber",
    category: "Research",
    x: 53.0,
    y: 20.0,
    icon: Layers,
    targetRoom: "research-chamber",
    targetExhibitIndex: 4,
    description: "Archival filing drawers and leather folios containing literature reviews, dataset permutations, and empirical findings from the IIT Delhi internship.",
    keyFeatures: ["Categorized research dossiers", "Parchment document reader", "Quantization audit logs"]
  },
  {
    id: "reflection",
    name: "Reflective Gallery",
    subtitle: "What The Experience Taught Me",
    category: "Reflection",
    x: 68.0,
    y: 62.0,
    icon: Sparkles,
    targetRoom: "reflective-room",
    description: "A tranquil stone hall featuring 3 carved tablets detailing the foundational pillars: 01 Research, 02 Evaluation, and 03 Production Engineering.",
    keyFeatures: ["Carved stone & brass tablets", "Pareto trade-off philosophy", "Grounded engineering takeaways"]
  },
  {
    id: "courtyard",
    name: "Inner Courtyard Garden",
    subtitle: "Sun-Drenched Cloister Garden & Fountain",
    category: "Entrance",
    x: 74.0,
    y: 35.0,
    icon: Trees,
    targetRoom: "courtyard",
    description: "An open-air central courtyard featuring geometric topiary hedges, stone benches, and a central tiered fountain beneath the afternoon sun.",
    keyFeatures: ["Manicured topiary hedge maze", "Tiered stone fountain", "Surrounding gothic window cloisters"]
  },
  {
    id: "monorail_station",
    name: "The Academy Station",
    subtitle: "Monorail Exit Platform",
    category: "Transit",
    x: 92.0,
    y: 15.0,
    icon: Train,
    targetRoom: "courtyard",
    description: "The elevated rail station where the Daanish Land Express monorail stops to board visitors for transit to other amusement park attractions.",
    keyFeatures: ["Glass & steel station canopy", "Seamless connection to park Monorail", "Direct return to Central Plaza"]
  }
];

interface AcademyCutawayViewerProps {
  onNavigateRoom: (room: "arrival" | "grand-hall" | "research-chamber" | "reflective-room" | "library" | "courtyard", exhibitIndex?: number) => void;
  onClose?: () => void;
}

export default function AcademyCutawayViewer({ onNavigateRoom, onClose }: AcademyCutawayViewerProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(
    ACADEMY_HOTSPOTS.find((h) => h.id === "research_chamber") || ACADEMY_HOTSPOTS[0]
  );
  const [filterCategory, setFilterCategory] = useState<string>("All");

  const categories = ["All", "Research", "Hall", "Library", "Reflection", "Entrance", "Transit"];

  const filteredHotspots = filterCategory === "All"
    ? ACADEMY_HOTSPOTS
    : ACADEMY_HOTSPOTS.filter((h) => h.category === filterCategory);

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8D2C4]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#8A5A36] uppercase bg-[#EFE8DC] px-2.5 py-0.5 rounded-full border border-[#D8D2C4]">
              SPATIAL ARCHITECTURE // CUTAWAY DOLLHOUSE VIEW
            </span>
            <span className="text-[10px] font-mono text-[#6E685C]">16:9 Architectural Model</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2A2621] mt-1">
            The Academy — Complete Interior Cutaway
          </h3>
          <p className="text-xs text-[#6E685C] max-w-2xl">
            An elevated architectural cutaway revealing the unified spatial layout of the Academy. The Research Chamber acts as the central focal point, connected via sunlit cloister corridors to the Grand Hall, Library, and Inner Courtyard.
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white border border-[#D5CEC2] hover:border-[#8A5A36] text-[#2A2621] flex items-center gap-1.5 transition-all cursor-pointer self-start sm:self-auto shadow-xs"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close Blueprint</span>
          </button>
        )}
      </div>

      {/* Filter Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[10px] font-mono text-[#8C8476] uppercase mr-1 hidden sm:inline">Highlight:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              filterCategory === cat
                ? "bg-[#2A2621] text-white font-bold shadow-xs"
                : "bg-[#FAF6EE] text-[#6E685C] border border-[#E0D8CA] hover:bg-white hover:text-[#2A2621]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ─── ISOMETRIC CUTAWAY IMAGE WITH INTERACTIVE HOTSPOTS ─── */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-[#D5C6B0] bg-[#22211E] shadow-2xl aspect-[16/9] select-none">
        
        {/* The 3D Architectural Cutaway Render */}
        <img
          src="/images/academy/academy_cutaway.jpg"
          alt="The Academy Architectural Cutaway Concept"
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
        />

        {/* Ambient Darkened Vignette for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

        {/* Interactive Hotspot Markers */}
        {filteredHotspots.map((hotspot) => {
          const isSelected = selectedHotspot?.id === hotspot.id;
          const isFocal = hotspot.id === "research_chamber" || hotspot.id === "carla_sim";

          return (
            <motion.button
              key={hotspot.id}
              onClick={() => setSelectedHotspot(hotspot)}
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer flex items-center justify-center`}
            >
              {/* Outer Pulse Ring */}
              <span
                className={`absolute w-8 h-8 rounded-full animate-ping opacity-60 pointer-events-none ${
                  isFocal ? "bg-[#C9A84C]" : "bg-[#4F7DF3]"
                }`}
              />

              {/* Central Glowing Pin */}
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg transition-all ${
                  isSelected
                    ? "bg-[#C9A84C] text-black ring-4 ring-white scale-125"
                    : isFocal
                    ? "bg-[#D4AF37] text-white ring-2 ring-black"
                    : "bg-[#FAF8F4] text-[#2A2621] ring-2 ring-black/60 hover:bg-[#C9A84C] hover:text-black"
                }`}
              >
                {React.createElement(hotspot.icon, { className: "w-3 h-3" })}
              </div>

              {/* Tooltip Tag on Hover / Selection */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2.5 py-1 rounded-md bg-[#1C1814]/95 text-white text-[10px] font-mono whitespace-nowrap pointer-events-none border border-[#C9A84C]/40 shadow-xl transition-all ${
                  isSelected ? "opacity-100 scale-100" : "opacity-0 group-hover:opacity-100 scale-95"
                }`}
              >
                <div className="font-bold text-[#E6C66E]">{hotspot.name}</div>
                <div className="text-[9px] text-slate-300">{hotspot.subtitle}</div>
              </div>
            </motion.button>
          );
        })}

        {/* Legend Overlay at Bottom Left */}
        <div className="absolute bottom-3 left-3 bg-[#1C1814]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 text-white text-xs font-mono flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-[10px] text-slate-200">Focal: Research Chamber & CARLA Sim</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FAF8F4]" />
            <span className="text-[10px] text-slate-300">Connected Academic Wings</span>
          </div>
        </div>

      </div>

      {/* ─── SELECTED ROOM ARCHITECTURAL DETAIL DRAWER ─── */}
      <AnimatePresence mode="wait">
        {selectedHotspot && (
          <motion.div
            key={selectedHotspot.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 md:p-8 rounded-3xl bg-white border border-[#D5C6B0] shadow-sm relative overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              {/* Left Column: Room Overview */}
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8A5A36] bg-[#FAF3E8] px-2.5 py-0.5 rounded-full border border-[#E8DAC6]">
                    WING: {selectedHotspot.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#8C8476]">
                    SPATIAL NODE #{selectedHotspot.id.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#2A2621]">
                  {selectedHotspot.name}
                </h3>
                <p className="text-xs font-serif text-[#8A5A36] font-medium">
                  {selectedHotspot.subtitle}
                </p>

                <p className="text-xs text-[#4A453C] leading-relaxed pt-1">
                  {selectedHotspot.description}
                </p>

                {/* Key Architectural & Technical Features */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block mb-1.5">
                    Spatial & Exhibit Features:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedHotspot.keyFeatures.map((feat, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-[11px] font-mono text-[#2A2621] bg-[#FAF7F2] rounded-lg border border-[#E2DBD0]"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Room Enter Action */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-[#FAF6EE] to-[#EFE7D8] border border-[#D5C6B0] flex flex-col justify-between space-y-4 shrink-0 lg:w-72">
                <div>
                  <span className="text-[10px] font-mono text-[#8A5A36] uppercase font-bold tracking-wider block">
                    Interactive Transition
                  </span>
                  <h4 className="text-sm font-serif font-bold text-[#2A2621] mt-1">
                    Step Into This Room
                  </h4>
                  <p className="text-[11px] text-[#6E685C] mt-1 leading-relaxed">
                    Walk through the archway to explore the 3D room environment and interactive exhibits.
                  </p>
                </div>

                <button
                  onClick={() => onNavigateRoom(selectedHotspot.targetRoom, selectedHotspot.targetExhibitIndex)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-serif font-bold bg-[#8A5A36] text-white hover:bg-[#72492B] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
                >
                  <span>Explore {selectedHotspot.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
