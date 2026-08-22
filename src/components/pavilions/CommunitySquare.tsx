"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Landmark, Users, Gift, Sun, PenTool, CheckCircle } from "lucide-react";

interface Initiative {
  id: string;
  name: string;
  role: string;
  icon: React.ReactNode;
  impact: string;
  metrics: string;
  experience: string;
  color: string;
}

const INITIATIVES: Initiative[] = [
  {
    id: "blood",
    name: "Blood Donation Center",
    role: "Lead organizer & database coordinator",
    icon: <Landmark className="w-6 h-6 text-red-500" />,
    impact: "Created registration portals aligning city blood banks with university donors.",
    metrics: "200+ pints of critical blood supplies gathered.",
    experience: "Managed volunteer shifts, donation logs, and medical partner protocols.",
    color: "border-l-4 border-red-500"
  },
  {
    id: "education",
    name: "Education Kit Booth",
    role: "Supply logistics lead",
    icon: <Gift className="w-6 h-6 text-emerald-500" />,
    impact: "Directed supply drives, sorted items, and managed distribution logs.",
    metrics: "500+ student learning packs delivered to public schools.",
    experience: "Cataloged school rosters and led community collections.",
    color: "border-l-4 border-emerald-500"
  },
  {
    id: "solar",
    name: "Solar Kit Workshop",
    role: "Technical build organizer",
    icon: <Sun className="w-6 h-6 text-amber-500" />,
    impact: "Spearheaded assembly workshops to build emergency solar lighting systems.",
    metrics: "40+ households supplied with off-grid clean power kits.",
    experience: "Assembled solar panels, charge controllers, and battery packs.",
    color: "border-l-4 border-amber-500"
  },
  {
    id: "design",
    name: "Graphic Design & Media Office",
    role: "Digital brand coordinator",
    icon: <PenTool className="w-6 h-6 text-royal-blue" />,
    impact: "Designed informational pamphlets and managed social channel assets.",
    metrics: "NSS digital campaign reach increased by 45%.",
    experience: "Crafted layout mockups, handled event photography, and published announcements.",
    color: "border-l-4 border-royal-blue"
  }
];

interface CommunitySquareProps {
  onBack: () => void;
}

export default function CommunitySquare({ onBack }: CommunitySquareProps) {
  const [activeBuilding, setActiveBuilding] = useState<Initiative | null>(null);

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-[#FAF9F5] text-text-dark font-sans flex flex-col justify-between overflow-hidden">
      
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // COMMUNITY SQUARE
        </span>
      </div>

      {/* Plaza Layout */}
      <div className="max-w-6xl w-full mx-auto my-12 z-10 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">{"// COMMUNITY HUB"}</span>
          <h2 className="text-3xl md:text-5xl font-serif text-text-dark">NSS Village Square</h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Welcome to the Community Square. Each card represents a village building housing one of Daanish&apos;s leadership initiatives. Click on a building to step inside.
          </p>
        </div>

        {/* Village buildings grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {INITIATIVES.map((init, i) => (
            <motion.div
              key={init.id}
              onClick={() => setActiveBuilding(init)}
              className="p-6 rounded-2xl bg-white border border-border-stone hover:border-royal-blue shadow-sm hover:shadow-md cursor-pointer h-64 flex flex-col justify-between group transition-all"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div className="space-y-4">
                <div className="p-3 bg-stone-cream rounded-xl w-fit group-hover:bg-royal-blue/5 transition-colors">
                  {init.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-bold text-text-dark group-hover:text-royal-blue transition-colors">
                    {init.name}
                  </h3>
                  <span className="text-[9px] uppercase font-mono text-text-muted tracking-wider block">
                    {init.role}
                  </span>
                </div>
              </div>

              <div className="text-[10px] font-mono text-royal-blue flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Enter Building</span>
                <span className="text-xs">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Building Interior Lightbox Modal */}
      <AnimatePresence>
        {activeBuilding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveBuilding(null)}
              className="fixed inset-0 bg-[#FAF8F4]/95 backdrop-blur-xs"
            />

            {/* Building plaque detail */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative max-w-xl w-full bg-white border border-border-stone rounded-2xl p-6 md:p-8 shadow-lg z-10 space-y-6 ${activeBuilding.color}`}
            >
              <div className="space-y-2 pb-4 border-b border-border-stone/40">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-stone-cream rounded-lg">
                    {activeBuilding.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-text-dark">
                      {activeBuilding.name}
                    </h3>
                    <p className="text-[10px] uppercase font-mono text-text-muted tracking-wider">
                      {activeBuilding.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Story/Records */}
              <div className="space-y-4 text-xs md:text-sm text-text-muted leading-relaxed">
                <div className="space-y-1">
                  <h4 className="font-mono text-[10px] uppercase text-text-dark font-bold">Community Impact</h4>
                  <p>{activeBuilding.impact}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-mono text-[10px] uppercase text-text-dark font-bold">Output Metric</h4>
                  <p className="text-royal-blue font-semibold">{activeBuilding.metrics}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-mono text-[10px] uppercase text-text-dark font-bold">Volunteer Experience</h4>
                  <p>{activeBuilding.experience}</p>
                </div>
              </div>

              <div className="border-t border-border-stone/40 pt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-text-muted">NSS PROJECT LOGS</span>
                <button
                  onClick={() => setActiveBuilding(null)}
                  className="px-4 py-1.5 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full cursor-pointer transition-all"
                >
                  Step Outside
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Community Square // National Service Scheme logbooks.
      </div>
    </div>
  );
}
