"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles, BookOpen, Car, Cpu, BarChart3, Archive, Compass, Award, Layers, Eye } from "lucide-react";

import ResearchDeskExhibit from "./exhibits/ResearchDeskExhibit";
import AutonomousDrivingExhibit from "./exhibits/AutonomousDrivingExhibit";
import VisionPipelineExhibit from "./exhibits/VisionPipelineExhibit";
import BenchmarkingExhibit from "./exhibits/BenchmarkingExhibit";
import ResearchArchiveExhibit from "./exhibits/ResearchArchiveExhibit";

interface ResearchChamberProps {
  onBackToHall: () => void;
  onGoToReflectiveRoom: () => void;
  onOpenCutaway?: () => void;
  initialExhibitIndex?: number;
}

export default function ResearchChamber({
  onBackToHall,
  onGoToReflectiveRoom,
  onOpenCutaway,
  initialExhibitIndex = 0
}: ResearchChamberProps) {
  const [activeExhibit, setActiveExhibit] = useState<number>(initialExhibitIndex);

  const exhibits = [
    { id: 0, name: "Research Desk", subtitle: "Artifacts & Telemetry", icon: BookOpen },
    { id: 1, name: "Autonomous Driving", subtitle: "CARLA Simulator", icon: Car },
    { id: 2, name: "Vision Pipeline", subtitle: "Perception Stages", icon: Cpu },
    { id: 3, name: "Benchmarking", subtitle: "Model Evaluations", icon: BarChart3 },
    { id: 4, name: "Research Archive", subtitle: "Categorized Dossiers", icon: Archive }
  ];

  return (
    <div className="max-w-6xl w-full mx-auto space-y-8 animate-fadeIn">
      
      {/* ─── 3D SPATIAL RESEARCH LAB ENVIRONMENT VIEW ─── */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-[#D5C6B0] shadow-xl aspect-[16/9] max-h-[460px] bg-[#1C1814] select-none group">
        
        {/* Research Lab Photo Environment */}
        <img
          src="/images/academy/Research Laboratory.png"
          alt="The Academy Research Laboratory Interior"
          className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.02] transition-transform duration-1000 group-hover:scale-[1.02]"
        />

        {/* Ambient Darkened Gradient for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

        {/* Top Header Badge & Cutaway Quick Button */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1814]/85 backdrop-blur-md border border-[#C9A84C]/40 text-xs font-mono text-[#E6C66E] shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>IIT DELHI RESEARCH LABORATORY // SPATIAL VIEW</span>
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

        {/* Interactive Spatial Hotspots inside Research Lab */}
        {/* 1. Large CARLA Wall Display */}
        <button
          onClick={() => setActiveExhibit(1)}
          className="absolute top-[38%] left-[28%] -translate-x-1/2 -translate-y-1/2 group/btn cursor-pointer z-20"
        >
          <span className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B6FD8] animate-ping opacity-70 pointer-events-none" />
          <div className="px-3.5 py-1.5 rounded-full bg-[#1C1814]/90 backdrop-blur-md text-white border border-[#3B6FD8] text-[11px] font-mono flex items-center gap-1.5 shadow-xl group-hover/btn:bg-[#3B6FD8] transition-all">
            <Car className="w-3.5 h-3.5 text-[#8AB4F8]" />
            <span>CARLA Multi-Screen Simulator →</span>
          </div>
        </button>

        {/* 2. Researcher Oak Desk & Workstations */}
        <button
          onClick={() => setActiveExhibit(0)}
          className="absolute top-[68%] left-[18%] -translate-y-1/2 group/btn cursor-pointer z-20"
        >
          <span className="absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A84C] animate-ping opacity-60 pointer-events-none" />
          <div className="px-3 py-1 rounded-full bg-[#8A5A36] text-white border border-[#D4AF37] text-[11px] font-mono flex items-center gap-1.5 shadow-xl hover:scale-105 transition-all">
            <BookOpen className="w-3 h-3 text-[#E6C66E]" />
            <span>Oak Desk & Field Notes →</span>
          </div>
        </button>

        {/* 3. Mathematical Odometry Whiteboard */}
        <button
          onClick={() => setActiveExhibit(2)}
          className="absolute top-[52%] right-[16%] -translate-y-1/2 group/btn cursor-pointer z-20"
        >
          <span className="absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3E5B45] animate-ping opacity-60 pointer-events-none" />
          <div className="px-3 py-1 rounded-full bg-[#1C1814]/90 backdrop-blur-md text-white border border-[#3E5B45] text-[11px] font-mono flex items-center gap-1.5 shadow-xl hover:bg-[#3E5B45] transition-all">
            <Cpu className="w-3 h-3 text-[#A8E5B8]" />
            <span>Visual Odometry & Pipeline →</span>
          </div>
        </button>

        {/* Bottom Bar inside photo */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/90 text-xs font-mono bg-[#1C1814]/85 backdrop-blur-md p-3 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4CAF72] animate-pulse" />
            <span>Laboratory Facility: Live ROS 2 Nodes & Virtual Autonomous Test Loop</span>
          </div>
          <span className="text-[10px] text-slate-300">Select an exhibit below to inspect</span>
        </div>

      </div>

      {/* Chamber Header & Institution Portal Plaque */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#F9F5EC] via-[#F3EDE2] to-[#EBE2D3] border border-[#D5C6B0] shadow-sm relative overflow-hidden">
        
        {/* Subtle Stone & Architectural Watermark */}
        <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-10">
          <span className="text-7xl font-serif font-black text-[#8A5A36]">IITD</span>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest text-[#8A5A36] uppercase bg-white/80 px-3 py-1 rounded-full border border-[#D5C6B0] shadow-xs">
                CENTRAL RESEARCH CHAMBER // EXHIBITION 01
              </span>
              <span className="text-[10px] font-mono text-[#6E685C] bg-[#EFE7D8] px-2.5 py-0.5 rounded-full border border-[#D8CCBA]">
                May 2025 – July 2025
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2A2621]">
              IIT Delhi
            </h2>
            <p className="text-sm font-serif text-[#8A5A36] font-medium">
              IoT Research Intern <span className="text-[#6E685C] font-normal">· Dept. of Computer Science & Engineering</span>
            </p>

            <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono text-[#4A453C]">
              <span className="bg-white/90 px-2.5 py-1 rounded-md border border-[#D5C6B0]">
                ● Computer Vision
              </span>
              <span className="bg-white/90 px-2.5 py-1 rounded-md border border-[#D5C6B0]">
                ● Autonomous Driving
              </span>
              <span className="bg-white/90 px-2.5 py-1 rounded-md border border-[#D5C6B0]">
                ● Edge Systems Research
              </span>
            </div>
          </div>

          {/* Chamber Actions */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
            <button
              onClick={onBackToHall}
              className="px-4 py-2 text-xs font-mono rounded-xl bg-white border border-[#D5CEC2] hover:border-[#8A5A36] text-[#2A2621] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Grand Hall</span>
            </button>

            <button
              onClick={onGoToReflectiveRoom}
              className="px-4 py-2 text-xs font-mono rounded-xl bg-[#8A5A36] text-white hover:bg-[#72492B] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <span>Reflective Room</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Exhibit Navigation Shelf */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E2DBD0] scrollbar-none">
        {exhibits.map((ex, idx) => {
          const Icon = ex.icon;
          const isCurrent = activeExhibit === idx;

          return (
            <button
              key={ex.id}
              onClick={() => setActiveExhibit(idx)}
              className={`px-4 py-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 shrink-0 ${
                isCurrent
                  ? "bg-white border-[#2A2621] shadow-md ring-2 ring-[#C9A84C]/40"
                  : "bg-[#F5F0E6] border-[#DDD5C7] hover:bg-white hover:border-[#8A5A36]"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isCurrent ? "bg-[#8A5A36] text-white" : "bg-[#EAE2D2] text-[#8A5A36]"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono text-[#8C8476] uppercase block">
                  EXHIBIT 0{idx + 1}
                </span>
                <span className={`text-xs font-serif font-bold ${isCurrent ? "text-[#2A2621]" : "text-[#554E44]"}`}>
                  {ex.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Exhibit Display Frame */}
      <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#D5C6B0] shadow-sm">
        <AnimatePresence mode="wait">
          {activeExhibit === 0 && (
            <motion.div key="ex0" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
              <ResearchDeskExhibit />
            </motion.div>
          )}

          {activeExhibit === 1 && (
            <motion.div key="ex1" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
              <AutonomousDrivingExhibit />
            </motion.div>
          )}

          {activeExhibit === 2 && (
            <motion.div key="ex2" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
              <VisionPipelineExhibit />
            </motion.div>
          )}

          {activeExhibit === 3 && (
            <motion.div key="ex3" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
              <BenchmarkingExhibit />
            </motion.div>
          )}

          {activeExhibit === 4 && (
            <motion.div key="ex4" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }}>
              <ResearchArchiveExhibit />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Chamber Controls */}
        <div className="mt-10 pt-6 border-t border-[#EAE1D2] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              disabled={activeExhibit === 0}
              onClick={() => setActiveExhibit(Math.max(0, activeExhibit - 1))}
              className="px-3.5 py-1.5 text-xs font-mono rounded-lg bg-[#FAF6EE] border border-[#D5C6B0] text-[#2A2621] disabled:opacity-30 hover:bg-[#EFE7D8] cursor-pointer"
            >
              ← Previous Exhibit
            </button>
            <button
              disabled={activeExhibit === exhibits.length - 1}
              onClick={() => setActiveExhibit(Math.min(exhibits.length - 1, activeExhibit + 1))}
              className="px-3.5 py-1.5 text-xs font-mono rounded-lg bg-[#2A2621] text-white disabled:opacity-30 hover:bg-[#444] cursor-pointer"
            >
              Next Exhibit →
            </button>
          </div>

          <button
            onClick={onGoToReflectiveRoom}
            className="px-5 py-2.5 rounded-full text-xs font-serif font-bold text-[#8A5A36] bg-[#FAF3E8] border border-[#D4AF37] hover:bg-[#F5EAD4] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <span>Proceed to Reflective Room: &ldquo;What The Experience Taught Me&rdquo;</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
