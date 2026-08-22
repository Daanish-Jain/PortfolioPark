"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Award, Trophy, Compass, Sparkles } from "lucide-react";

interface Honor {
  id: string;
  title: string;
  category: string;
  badge: string;
  story: string;
  learning: string;
  journey: string;
}

const HONORS: Honor[] = [
  {
    id: "photo",
    title: "Photography Competitions",
    category: "State Laurels",
    badge: "1st Place University Gallery Feature",
    story: "Secured multiple top positions in state-level photo contests. Work featured in campus cityscapes galleries.",
    learning: "Honed street photography geometry, framing dynamic silhouettes, and editing light/shadow levels.",
    journey: "Walked Tokyo and Delhi alleys for months, testing high-contrast shadow layouts under low exposure settings."
  },
  {
    id: "tennis",
    title: "National Tennis Runner-Up",
    category: "National Athletics",
    badge: "Silver Medalist Junior Championships",
    story: "Earned second place in the National Junior Tennis Championships, playing against regional seeds.",
    learning: "Developed deep endurance, swift reflexes under match stress, and analytical strategy adjustments on court.",
    journey: "Completed 6 years of intensive training sessions, balancing daily schedules with engineering code builds."
  },
  {
    id: "french",
    title: "French Spelling Bee Champion",
    category: "Academic Distinction",
    badge: "1st Place Alliance Française",
    story: "Placed first in regional Alliance Française spelling bee, evaluating complex linguistics and verb declensions.",
    learning: "Built deep phonetics understanding, attention to linguistic accents, and focus under live pressure.",
    journey: "Studied french dictionaries and classical prose, analyzing morphological links to English vocabularies."
  }
];

interface HallOfFameProps {
  onBack: () => void;
}

export default function HallOfFame({ onBack }: HallOfFameProps) {
  const [activeHonor, setActiveHonor] = useState<Honor | null>(null);

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-stone-cream font-sans bg-wood-pattern flex flex-col justify-between overflow-hidden">
      
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // HALL OF ACHIEVEMENTS
        </span>
      </div>

      {/* Hall Layout */}
      <div className="max-w-6xl w-full mx-auto my-12 z-10 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono text-warm-gold uppercase tracking-widest block">{"// HALL OF ACCOLADES"}</span>
          <h2 className="text-3xl md:text-5xl font-serif text-text-dark">The Hall of Fame</h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Welcome to the Hall of achievements. Walk down the marble column rows and click on the illuminated glass showcases to inspect each award.
          </p>
        </div>

        {/* Showcases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {HONORS.map((honor, i) => (
            <motion.div
              key={honor.id}
              onClick={() => setActiveHonor(honor)}
              className="flex flex-col items-center space-y-6 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Virtual Pedestal / Glass Showcase */}
              <div className="w-full max-w-[280px] p-6 bg-white border border-border-stone hover:border-warm-gold/50 shadow-sm hover:shadow-md transition-all rounded-xl relative flex flex-col items-center group">
                
                {/* Spotlight ray */}
                <div className="absolute top-0 w-24 h-24 bg-radial-gradient from-amber-500/5 via-transparent to-transparent pointer-events-none rounded-full" />
                
                {/* Virtual Glass Dome outline */}
                <div className="w-full h-36 bg-stone-cream/40 rounded-t-lg border-x border-t border-border-stone/40 flex items-center justify-center relative">
                  <div className="p-4 bg-white rounded-full shadow-xs text-warm-gold group-hover:scale-110 transition-transform duration-300">
                    <Trophy className="w-8 h-8" />
                  </div>
                </div>

                {/* Pedestal Base */}
                <div className="w-full bg-white border-t border-border-stone/40 py-4 text-center mt-3">
                  <h3 className="font-serif text-sm text-text-dark font-bold group-hover:text-warm-gold transition-colors">
                    {honor.title}
                  </h3>
                  <span className="text-[9px] uppercase font-mono text-text-muted tracking-wider block mt-1">
                    {honor.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Showcase Detail Lightbox Modal */}
      <AnimatePresence>
        {activeHonor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveHonor(null)}
              className="fixed inset-0 bg-[#FAF8F4]/95 backdrop-blur-xs"
            />

            {/* Display Plate */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-xl w-full bg-white border border-border-stone rounded-2xl p-6 md:p-8 shadow-lg z-10 space-y-6"
            >
              <div className="space-y-2 pb-4 border-b border-border-stone/40">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-stone-cream rounded-lg text-warm-gold">
                    <Award className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-text-dark">
                      {activeHonor.title}
                    </h3>
                    <p className="text-[10px] uppercase font-mono text-text-muted tracking-wider">
                      {activeHonor.badge}
                    </p>
                  </div>
                </div>
              </div>

              {/* Story/Records */}
              <div className="space-y-4 text-xs md:text-sm text-text-muted leading-relaxed">
                <div className="space-y-1">
                  <h4 className="font-mono text-[10px] uppercase text-text-dark font-bold">The Accolade</h4>
                  <p>{activeHonor.story}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-mono text-[10px] uppercase text-text-dark font-bold">The Journey</h4>
                  <p>{activeHonor.journey}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-mono text-[10px] uppercase text-text-dark font-bold">Key Learnings</h4>
                  <p>{activeHonor.learning}</p>
                </div>
              </div>

              <div className="border-t border-border-stone/40 pt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-text-muted uppercase">ACCOLADE NO. DJ-{activeHonor.id.toUpperCase()}</span>
                <button
                  onClick={() => setActiveHonor(null)}
                  className="px-4 py-1.5 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full cursor-pointer transition-all"
                >
                  Step Back
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Hall of Fame // Accolade registers.
      </div>
    </div>
  );
}
