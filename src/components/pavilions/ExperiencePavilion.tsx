"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Landmark, BookOpen, Compass, Trees, Train, Sparkles, Layers } from "lucide-react";

import AcademyArrival from "./academy/AcademyArrival";
import AcademyGrandHall from "./academy/AcademyGrandHall";
import ResearchChamber from "./academy/ResearchChamber";
import ReflectiveRoom from "./academy/ReflectiveRoom";
import AcademyLibrary from "./academy/AcademyLibrary";
import AcademyCourtyard from "./academy/AcademyCourtyard";
import AcademyCutawayViewer from "./academy/AcademyCutawayViewer";

type AcademyRoom =
  | "arrival"
  | "grand-hall"
  | "research-chamber"
  | "reflective-room"
  | "library"
  | "courtyard"
  | "cutaway";

interface ExperiencePavilionProps {
  onBack: () => void;
}

export default function ExperiencePavilion({ onBack }: ExperiencePavilionProps) {
  const [currentRoom, setCurrentRoom] = useState<AcademyRoom>("arrival");
  const [targetExhibitIndex, setTargetExhibitIndex] = useState<number>(0);

  const roomNames: Record<AcademyRoom, string> = {
    arrival: "ARRIVAL // THE ACADEMY STATION",
    "grand-hall": "GRAND HALL // CENTRAL ROTUNDA",
    "research-chamber": "WEST WING // IIT DELHI RESEARCH CHAMBER",
    "reflective-room": "GALLERY // WHAT THE EXPERIENCE TAUGHT ME",
    library: "EAST WING // THE ACADEMY LIBRARY",
    courtyard: "SOUTH CLOISTER // COURTYARD & MONORAIL STATION",
    cutaway: "SPATIAL BLUEPRINT // ARCHITECTURAL CUTAWAY"
  };

  const handleNavigateFromCutaway = (
    room: "arrival" | "grand-hall" | "research-chamber" | "reflective-room" | "library" | "courtyard",
    exhibitIndex?: number
  ) => {
    if (exhibitIndex !== undefined) {
      setTargetExhibitIndex(exhibitIndex);
    }
    setCurrentRoom(room);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#FAF8F4] text-[#2A2621] font-sans flex flex-col justify-between overflow-x-hidden selection:bg-[#C9A84C]/30">
      
      {/* Background Architectural Blueprint Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(#8A5A36_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.035] pointer-events-none" />

      {/* Floating Sunbeam Particle Accents */}
      <div
        className="fixed top-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(254, 235, 160, 0.7) 0%, transparent 70%)" }}
      />

      {/* ─── TOP HUD NAVIGATION ─── */}
      {currentRoom !== "arrival" && (
        <header className="sticky top-0 z-40 w-full bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#E8E2D6] px-4 md:px-8 py-3">
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-3">
            
            {/* Back Button */}
            <button
              onClick={onBack}
              className="px-3.5 py-1.5 border border-[#D5CEC2] hover:border-[#8A5A36] bg-white text-[#2A2621] font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Daanish Land Monorail</span>
            </button>

            {/* Breadcrumb Indicator */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8A5A36] animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest text-[#6E685C] bg-[#F4EFE6] px-3 py-1 border border-[#D5CEC2] rounded-full uppercase">
                {roomNames[currentRoom]}
              </span>
            </div>

            {/* Quick Room & Cutaway Switchers */}
            <div className="flex items-center gap-1">
              
              {/* Cutaway Blueprint Button */}
              <button
                onClick={() => setCurrentRoom("cutaway")}
                title="Architectural Cutaway (Dollhouse Model)"
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                  currentRoom === "cutaway"
                    ? "bg-[#8A5A36] text-white border-[#8A5A36] shadow-sm"
                    : "bg-white text-[#8A5A36] border-[#D5CEC2] hover:border-[#8A5A36]"
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span className="hidden md:inline">Cutaway Blueprint</span>
              </button>

              <button
                onClick={() => setCurrentRoom("grand-hall")}
                title="Grand Hall"
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  currentRoom === "grand-hall"
                    ? "bg-[#8A5A36] text-white border-[#8A5A36]"
                    : "bg-white text-[#6E685C] border-[#D5CEC2] hover:border-[#8A5A36]"
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentRoom("research-chamber")}
                title="IIT Delhi Research Chamber"
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  currentRoom === "research-chamber"
                    ? "bg-[#8A5A36] text-white border-[#8A5A36]"
                    : "bg-white text-[#6E685C] border-[#D5CEC2] hover:border-[#8A5A36]"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentRoom("library")}
                title="Academy Library"
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  currentRoom === "library"
                    ? "bg-[#8A5A36] text-white border-[#8A5A36]"
                    : "bg-white text-[#6E685C] border-[#D5CEC2] hover:border-[#8A5A36]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentRoom("courtyard")}
                title="Academy Courtyard & Station"
                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                  currentRoom === "courtyard"
                    ? "bg-[#8A5A36] text-white border-[#8A5A36]"
                    : "bg-white text-[#6E685C] border-[#D5CEC2] hover:border-[#8A5A36]"
                }`}
              >
                <Train className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </header>
      )}

      {/* ─── MAIN ATTRACTION CHAMBERS ─── */}
      <main className={`w-full flex-1 ${currentRoom === "arrival" ? "" : "py-8 px-4 md:px-8"}`}>
        <AnimatePresence mode="wait">
          
          {/* 1. Cinematic Arrival */}
          {currentRoom === "arrival" && (
            <motion.div
              key="arrival"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <AcademyArrival onCompleteArrival={() => setCurrentRoom("grand-hall")} onBack={onBack} />
            </motion.div>
          )}

          {/* 2. Architectural Cutaway View */}
          {currentRoom === "cutaway" && (
            <motion.div
              key="cutaway"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="max-w-6xl w-full mx-auto"
            >
              <AcademyCutawayViewer
                onNavigateRoom={handleNavigateFromCutaway}
                onClose={() => setCurrentRoom("grand-hall")}
              />
            </motion.div>
          )}

          {/* 3. The Grand Hall */}
          {currentRoom === "grand-hall" && (
            <motion.div
              key="grand-hall"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <AcademyGrandHall
                onEnterResearchChamber={() => setCurrentRoom("research-chamber")}
                onEnterLibrary={() => setCurrentRoom("library")}
                onEnterReflectiveRoom={() => setCurrentRoom("reflective-room")}
                onEnterCourtyard={() => setCurrentRoom("courtyard")}
                onOpenCutaway={() => setCurrentRoom("cutaway")}
              />
            </motion.div>
          )}

          {/* 4. Central Research Chamber (IIT Delhi) */}
          {currentRoom === "research-chamber" && (
            <motion.div
              key="research-chamber"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <ResearchChamber
                onBackToHall={() => setCurrentRoom("grand-hall")}
                onGoToReflectiveRoom={() => setCurrentRoom("reflective-room")}
                onOpenCutaway={() => setCurrentRoom("cutaway")}
                initialExhibitIndex={targetExhibitIndex}
              />
            </motion.div>
          )}

          {/* 5. Reflective Gallery */}
          {currentRoom === "reflective-room" && (
            <motion.div
              key="reflective-room"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <ReflectiveRoom
                onBackToChamber={() => setCurrentRoom("research-chamber")}
                onGoToLibrary={() => setCurrentRoom("library")}
                onGoToCourtyard={() => setCurrentRoom("courtyard")}
              />
            </motion.div>
          )}

          {/* 6. The Academy Library */}
          {currentRoom === "library" && (
            <motion.div
              key="library"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <AcademyLibrary
                onBackToHall={() => setCurrentRoom("grand-hall")}
                onGoToCourtyard={() => setCurrentRoom("courtyard")}
              />
            </motion.div>
          )}

          {/* 7. The Courtyard & Monorail Station */}
          {currentRoom === "courtyard" && (
            <motion.div
              key="courtyard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <AcademyCourtyard
                onBackToHall={() => setCurrentRoom("grand-hall")}
                onEnterResearchChamber={() => setCurrentRoom("research-chamber")}
                onReturnToMonorail={onBack}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* ─── FOOTER HUD ─── */}
      {currentRoom !== "arrival" && (
        <footer className="w-full border-t border-[#E8E2D6] py-4 px-4 text-center text-[10px] font-mono text-[#8C8476] bg-[#FAF8F4]">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>THE ACADEMY // Experience & Research Attraction</span>
            <span>Daanish Land · Amusement Park Portfolio</span>
          </div>
        </footer>
      )}

    </div>
  );
}
