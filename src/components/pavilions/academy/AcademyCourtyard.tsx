"use client";

import React from "react";
import { motion } from "framer-motion";
import { Train, ArrowLeft, ArrowRight, Compass, Sparkles, Trees, Landmark } from "lucide-react";

interface AcademyCourtyardProps {
  onBackToHall: () => void;
  onEnterResearchChamber: () => void;
  onReturnToMonorail: () => void;
}

export default function AcademyCourtyard({
  onBackToHall,
  onEnterResearchChamber,
  onReturnToMonorail
}: AcademyCourtyardProps) {
  return (
    <div className="max-w-5xl w-full mx-auto space-y-8 animate-fadeIn">
      
      {/* Courtyard Header & Garden Atmosphere */}
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-b from-[#FAF8F2] via-[#F4EFE6] to-[#EAE2D4] border border-[#D5C6B0] shadow-sm text-center relative overflow-hidden">
        
        {/* Soft Sunlight Flare */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(254, 235, 160, 0.8) 0%, rgba(244, 220, 130, 0.2) 60%, transparent 80%)" }}
        />

        <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF3E8] border border-[#D4AF37] text-[10px] font-mono uppercase tracking-widest text-[#8A5A36]">
            <Trees className="w-3.5 h-3.5 text-[#3E5B45]" />
            <span>SUNLIT CLOISTERS // COURTYARD GARDEN</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2A2621]">
            The Academy Courtyard
          </h2>
          <p className="text-xs sm:text-sm text-[#6E685C] leading-relaxed">
            The stone cloisters open out into a quiet, sun-drenched courtyard surrounded by old oak trees and gothic arches. Ahead lies the Academy Monorail Platform.
          </p>
        </div>
      </div>

      {/* ─── THE ACADEMY STATION PLATFORM ─── */}
      <div className="p-8 rounded-3xl bg-white border border-[#D5C6B0] shadow-md relative overflow-hidden">
        
        {/* Station Plaque */}
        <div className="text-center space-y-2 pb-6 border-b border-[#EAE1D2]">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8A5A36] bg-[#FAF6EE] px-3 py-1 rounded-full border border-[#D5C6B0]">
            <Train className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>DAANISH LAND EXPRESS // STATION 05</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#2A2621]">
            THE ACADEMY STATION
          </h3>
          <p className="text-xs font-mono text-[#6E685C]">
            Direct rapid transit connection across the Daanish Land Amusement Park
          </p>
        </div>

        {/* Departure Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
          
          {/* Action 1: Return to Daanish Land */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={onReturnToMonorail}
            className="p-6 rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F7F2EA] border border-[#DDD5C7] hover:border-[#8A5A36] cursor-pointer flex flex-col justify-between transition-all"
          >
            <div>
              <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">
                Platform Track A
              </span>
              <h4 className="text-lg font-serif font-bold text-[#2A2621] mt-1">
                ← Return to Daanish Land
              </h4>
              <p className="text-xs text-[#6E685C] mt-2 leading-relaxed">
                Take the stone promenade back to the central theme park plaza and explore other pavilions.
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#EAE1D2] flex items-center justify-between text-xs font-mono text-[#8A5A36]">
              <span>Exit Attraction</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </div>
          </motion.div>

          {/* Action 2: Board the Monorail */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={onReturnToMonorail}
            className="p-6 rounded-2xl bg-gradient-to-b from-[#2A2621] to-[#1C1814] text-white border border-[#443E36] hover:border-[#C9A84C] cursor-pointer flex flex-col justify-between transition-all shadow-md"
          >
            <div>
              <span className="text-[10px] font-mono text-[#C9A84C] uppercase tracking-wider block">
                Express Line
              </span>
              <h4 className="text-lg font-serif font-bold text-white mt-1 flex items-center gap-2">
                <Train className="w-4 h-4 text-[#C9A84C]" />
                <span>🚆 Board the Monorail</span>
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Step inside the high-tech carriage to view the interactive park transit map and navigate to the next attraction.
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-700 flex items-center justify-between text-xs font-mono text-[#C9A84C]">
              <span>Board Train</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.div>

        </div>

        {/* Back into Academy Options */}
        <div className="pt-4 border-t border-[#EAE1D2] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#6E685C]">
          <span>Still exploring?</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToHall}
              className="px-3 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#D5C6B0] hover:bg-white text-[#2A2621] transition-all cursor-pointer"
            >
              ← Back to Grand Hall
            </button>
            <button
              onClick={onEnterResearchChamber}
              className="px-3 py-1.5 rounded-lg bg-[#8A5A36] text-white hover:bg-[#72492B] transition-all cursor-pointer"
            >
              Revisit Research Chamber →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
