"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, BookOpen, Clock, Sparkles, ArrowRight, Lock, Trees, Landmark, Layers } from "lucide-react";

interface AcademyGrandHallProps {
  onEnterResearchChamber: () => void;
  onEnterLibrary: () => void;
  onEnterReflectiveRoom: () => void;
  onEnterCourtyard: () => void;
  onOpenCutaway?: () => void;
}

export default function AcademyGrandHall({
  onEnterResearchChamber,
  onEnterLibrary,
  onEnterReflectiveRoom,
  onEnterCourtyard,
  onOpenCutaway
}: AcademyGrandHallProps) {
  const [selectedWing, setSelectedWing] = useState<string>("chamber");

  const wings = [
    {
      id: "chamber",
      name: "Research Chamber",
      badge: "ACTIVE // IIT DELHI",
      badgeColor: "bg-[#8A5A36] text-white",
      status: "open",
      institution: "IIT Delhi · IoT Research Intern",
      focus: "Computer Vision · Autonomous Driving",
      actionLabel: "Enter Chamber →",
      action: onEnterResearchChamber
    },
    {
      id: "library",
      name: "The Academy Library",
      badge: "READING ALCOVE",
      badgeColor: "bg-[#3B6FD8] text-white",
      status: "open",
      institution: "General Collection",
      focus: "AI · Vision · Robotics · Systems",
      actionLabel: "Enter Library →",
      action: onEnterLibrary
    },
    {
      id: "reflection",
      name: "Reflective Gallery",
      badge: "3 PILLARS",
      badgeColor: "bg-[#3E5B45] text-white",
      status: "open",
      institution: "Core Engineering Principles",
      focus: "Research · Evaluation · Engineering",
      actionLabel: "Visit Gallery →",
      action: onEnterReflectiveRoom
    },
    {
      id: "industry",
      name: "Industry Pavilion",
      badge: "FUTURE EXPANSION",
      badgeColor: "bg-[#EAE4D8] text-[#8C8476] border border-[#D5CEC2]",
      status: "reserved",
      institution: "Upcoming Chapter",
      focus: "Large-Scale Systems",
      actionLabel: "Reserved",
      action: () => {}
    }
  ];

  return (
    <div className="max-w-6xl w-full mx-auto space-y-8 animate-fadeIn">
      
      {/* ─── 3D SPATIAL GRAND HALL ENVIRONMENT VIEW ─── */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-[#D5C6B0] shadow-xl aspect-[16/9] max-h-[460px] bg-[#1C1814] select-none group">
        
        {/* Main Hall Photo Environment */}
        <img
          src="/images/academy/Main Hall.png"
          alt="The Academy Grand Hall Interior"
          className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.02] transition-transform duration-1000 group-hover:scale-[1.02]"
        />

        {/* Ambient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

        {/* Top Header Badge & Cutaway Quick Button */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1814]/80 backdrop-blur-md border border-[#C9A84C]/40 text-xs font-mono text-[#E6C66E] shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>CENTRAL ROTUNDA</span>
          </div>

          {onOpenCutaway && (
            <button
              onClick={onOpenCutaway}
              className="px-4 py-1.5 rounded-full text-xs font-mono bg-[#8A5A36] text-white hover:bg-[#72492B] border border-[#C9A84C] flex items-center gap-2 shadow-lg transition-all cursor-pointer hover:scale-105"
            >
              <Layers className="w-3.5 h-3.5 text-[#E6C66E]" />
              <span>Architectural Cutaway</span>
            </button>
          )}
        </div>

        {/* Interactive Hotspots */}
        <button
          onClick={onEnterResearchChamber}
          className="absolute top-[60%] left-[16%] -translate-y-1/2 group/btn cursor-pointer z-20"
        >
          <span className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A84C] animate-ping opacity-60 pointer-events-none" />
          <div className="px-3 py-1 rounded-full bg-[#8A5A36] text-white border border-[#D4AF37] text-[11px] font-mono flex items-center gap-1.5 shadow-xl hover:scale-105 transition-all">
            <Landmark className="w-3 h-3 text-[#E6C66E]" />
            <span>West Wing: Research Chamber →</span>
          </div>
        </button>

        <button
          onClick={onEnterLibrary}
          className="absolute top-[62%] right-[14%] -translate-y-1/2 group/btn cursor-pointer z-20"
        >
          <span className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F7DF3] animate-ping opacity-60 pointer-events-none" />
          <div className="px-3 py-1 rounded-full bg-[#1C1814]/90 backdrop-blur-md text-white border border-[#4F7DF3] text-[11px] font-mono flex items-center gap-1.5 shadow-xl hover:bg-[#3B6FD8] transition-all">
            <BookOpen className="w-3 h-3 text-[#99BEFF]" />
            <span>East Wing: Library →</span>
          </div>
        </button>

      </div>

      {/* ─── CENTRAL MONUMENT (MINIMAL) ─── */}
      <div className="relative p-6 md:p-8 rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#F2EAE0] border border-[#D5C6B0] shadow-sm text-center">
        <div className="space-y-2 max-w-2xl mx-auto">
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#8A5A36]">
            ACADEMIC SANCTUARY
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-[#2A2621]">
            MY PROFESSIONAL JOURNEY
          </h1>
          <blockquote className="text-sm sm:text-base font-serif italic text-[#8A5A36]">
            &ldquo;A collection of experiences where curiosity became practice.&rdquo;
          </blockquote>
        </div>
      </div>

      {/* ─── WING DIRECTORY GRID (MINIMAL) ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {wings.map((wing) => {
          const isSelected = selectedWing === wing.id;
          const isReserved = wing.status === "reserved";

          return (
            <motion.div
              key={wing.id}
              whileHover={isReserved ? {} : { y: -2 }}
              onClick={() => {
                if (!isReserved) {
                  setSelectedWing(wing.id);
                  wing.action();
                }
              }}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                isReserved
                  ? "bg-[#FAF7F2]/60 border-[#E5E0D8] opacity-75 cursor-not-allowed"
                  : isSelected
                  ? "bg-white border-[#8A5A36] shadow-md ring-2 ring-[#C9A84C]/40 cursor-pointer"
                  : "bg-[#FFFDF9] border-[#DDD5C7] hover:border-[#8A5A36] hover:bg-white cursor-pointer"
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-2">
                  <span className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${wing.badgeColor}`}>
                    {wing.badge}
                  </span>
                  {isReserved ? (
                    <Lock className="w-3 h-3 text-[#A8A094]" />
                  ) : (
                    <Compass className="w-3 h-3 text-[#8A5A36]" />
                  )}
                </div>

                <h4 className="text-sm font-serif font-bold text-[#2A2621] mt-1">
                  {wing.name}
                </h4>
                <span className="text-[11px] font-mono text-[#8A5A36] block">
                  {wing.institution}
                </span>
                <span className="text-[10px] font-mono text-[#6E685C] block mt-2">
                  {wing.focus}
                </span>
              </div>

              <div className="mt-4 pt-2 border-t border-[#EAE1D2] flex items-center justify-between text-xs font-mono text-[#8A5A36]">
                <span>{wing.actionLabel}</span>
                {!isReserved && <ArrowRight className="w-3 h-3" />}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ─── COURTYARD TRANSIT PORTAL ─── */}
      <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#D5C6B0] flex items-center justify-between gap-4">
        <div className="text-xs font-serif font-bold text-[#2A2621]">
          The Academy Station & Inner Courtyard
        </div>

        <button
          onClick={onEnterCourtyard}
          className="px-4 py-2 rounded-xl text-xs font-mono bg-[#2A2621] text-white hover:bg-[#444] flex items-center gap-1.5 transition-all cursor-pointer shadow-sm shrink-0"
        >
          <span>Courtyard Exit →</span>
        </button>
      </div>

    </div>
  );
}
