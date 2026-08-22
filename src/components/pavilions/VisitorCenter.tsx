"use client";

import React, { useState } from "react";
import {motion, AnimatePresence} from "framer-motion";
import {Heart, Compass, ArrowLeft, Target, Coffee} from "lucide-react";

interface VisitorCenterProps {
  onBack: () => void;
}

export default function VisitorCenter({ onBack }: VisitorCenterProps) {
  const [activeTab, setActiveTab] = useState<"who" | "timeline" | "values">("who");

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-stone-cream font-sans bg-wood-pattern flex flex-col justify-between">
      {/* Top Navigation HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          Exhibit Hall // Visitor Center
        </span>
      </div>

      {/* Main Museum Building Layout */}
      <div className="max-w-6xl w-full mx-auto my-12 grid grid-cols-1 lg:grid-cols-4 gap-8 z-10 items-stretch">
        
        {/* Exhibit Directory Sidebar */}
        <div className="lg:col-span-1 flex flex-col justify-between p-6 rounded-2xl bg-white border border-border-stone shadow-sm">
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-serif text-text-dark">Exhibits Directory</h3>
              <p className="text-xs text-text-muted">Explore the storyboards describing Daanish&apos;s journey.</p>
            </div>
            
            <nav className="flex flex-col gap-2.5">
              {[
                { id: "who", label: "The Welcome Arch", sub: "Who I Am & Goals" },
                { id: "timeline", label: "The Timeline Wall", sub: "Academic Journey" },
                { id: "values", label: "The Artifact Table", sub: "Passions & Values" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "who" | "timeline" | "values")}
                  className={`w-full p-3 text-left rounded-xl border transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "border-royal-blue bg-royal-blue/5 text-text-dark"
                      : "border-border-stone bg-stone-cream/50 text-text-muted hover:bg-stone-cream hover:border-border-stone/80"
                  }`}
                >
                  <h4 className="text-xs font-semibold">{tab.label}</h4>
                  <p className="text-[9px] uppercase font-mono tracking-wider opacity-80 mt-0.5">{tab.sub}</p>
                </button>
              ))}
            </nav>
          </div>

          {/* Miniature Botanical Window rendering in the sidebar */}
          <div className="mt-8 p-4 bg-stone-cream/60 border border-border-stone/60 rounded-xl relative overflow-hidden flex flex-col gap-1.5">
            <div className="text-[10px] uppercase font-mono text-text-muted tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-soft-emerald animate-pulse" /> Botanical Window
            </div>
            <p className="text-[10px] text-text-muted leading-relaxed">
              Warm sunshine filters through the museum windows. Indoor ferns sway gently in the afternoon air.
            </p>
          </div>
        </div>

        {/* Dynamic Display Chamber */}
        <div className="lg:col-span-3 min-h-[480px] p-6 md:p-8 rounded-2xl bg-white border border-border-stone shadow-sm relative overflow-hidden flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeTab === "who" && (
              <motion.div
                key="who"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 flex-1 flex flex-col justify-center"
              >
                <div className="space-y-2">
                  <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">{"// EXHIBIT A // THE WELCOME ARCH"}</span>
                  <h2 className="text-3xl font-serif text-text-dark leading-tight">Daanish Jain</h2>
                  <p className="text-sm font-mono text-text-muted italic">AI Engineer & Computer Vision Researcher</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-4 text-xs md:text-sm text-text-muted leading-relaxed">
                    <p>
                      Hello, traveller! I am a final-year engineering student driven by a profound fascination for autonomous navigation, computer vision, and building end-to-end full-stack architectures.
                    </p>
                    <p>
                      My technical curiosity spans deep learning pipelines, monocular path detection, real-time emergency dispatch interfaces, and scalable supply-chain software.
                    </p>
                  </div>
                  
                  {/* Goals & Focus Display */}
                  <div className="p-4 bg-stone-cream rounded-xl border border-border-stone space-y-4">
                    <h3 className="text-xs font-mono uppercase font-bold tracking-wider text-text-dark flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-warm-gold" /> Current Objectives
                    </h3>
                    <ul className="space-y-3.5 text-xs text-text-muted">
                      <li className="flex gap-2">
                        <span className="text-royal-blue">✦</span>
                        <span>Exploring research internships in Computer Vision & Robotics.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-soft-emerald">✦</span>
                        <span>Benchmarking panoptic models in unstructured navigation settings.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-warm-gold">✦</span>
                        <span>Engaging in open-source AI integrations.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "timeline" && (
              <motion.div
                key="timeline"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 flex-1 flex flex-col justify-center"
              >
                <div className="space-y-1">
                  <span className="text-xs font-mono text-soft-emerald uppercase tracking-widest block">{"// EXHIBIT B // THE TIMELINE WALL"}</span>
                  <h2 className="text-3xl font-serif text-text-dark">Academic Journey</h2>
                </div>

                <div className="relative border-l border-border-stone pl-6 space-y-8 py-3">
                  {/* Timeline Event 1 */}
                  <div className="relative space-y-1.5">
                    <div className="absolute top-1.5 -left-[29px] w-3.5 h-3.5 rounded-full bg-white border-2 border-soft-emerald flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-soft-emerald" />
                    </div>
                    <span className="text-[10px] font-mono text-text-muted bg-stone-cream px-2 py-0.5 rounded border border-border-stone">
                      2022 - Present
                    </span>
                    <h3 className="text-sm font-bold text-text-dark flex items-center gap-2">
                      <span>B.Tech in Computer Science & Engineering</span>
                      <span className="text-xs text-text-muted font-normal">| Pursuing</span>
                    </h3>
                    <p className="text-xs text-text-muted max-w-2xl leading-relaxed">
                      Rigorous academic foundation in algorithms, systems engineering, deep learning, computer graphics, and robotics networks.
                    </p>
                  </div>

                  {/* Timeline Event 2 */}
                  <div className="relative space-y-1.5">
                    <div className="absolute top-1.5 -left-[29px] w-3.5 h-3.5 rounded-full bg-white border-2 border-royal-blue flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-royal-blue" />
                    </div>
                    <span className="text-[10px] font-mono text-text-muted bg-stone-cream px-2 py-0.5 rounded border border-border-stone">
                      May 2025 - July 2025
                    </span>
                    <h3 className="text-sm font-bold text-text-dark flex items-center gap-2">
                      <span>IoT Research Intern</span>
                      <span className="text-xs text-royal-blue font-semibold">@ IIT Delhi</span>
                    </h3>
                    <p className="text-xs text-text-muted max-w-2xl leading-relaxed">
                      Conducted modeling, training, and benchmarking inside simulated virtual autopilot environments under the CSE department, optimizing path-detection pipelines.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "values" && (
              <motion.div
                key="values"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 flex-1 flex flex-col justify-center"
              >
                <div className="space-y-1">
                  <span className="text-xs font-mono text-warm-gold uppercase tracking-widest block">{"// EXHIBIT C // THE ARTIFACT TABLE"}</span>
                  <h2 className="text-3xl font-serif text-text-dark">Passions & Core Values</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {[
                    {
                      icon: <Coffee className="w-5 h-5 text-amber-600" />,
                      title: "Handcrafted Engineering",
                      desc: "I believe code is an art form. Layouts, telemetry interfaces, and APIs should feel meticulously detailed, beautiful, and fluid."
                    },
                    {
                      icon: <Compass className="w-5 h-5 text-royal-blue" />,
                      title: "Autonomous Exploration",
                      desc: "The thrill of teaching physical cameras and algorithms to navigate real-world environments safely, mapping safe paths dynamically."
                    },
                    {
                      icon: <Heart className="w-5 h-5 text-rose-500" />,
                      title: "Community Outreach",
                      desc: "Volunteering with the NSS to engineer solar kits and run medical drives, making sure technology directly benefits rural households."
                    }
                  ].map((value, i) => (
                    <div key={i} className="p-4 bg-stone-cream/45 border border-border-stone rounded-xl space-y-3.5 hover:bg-white hover:border-royal-blue/35 transition-all">
                      <div className="p-2 bg-white rounded-lg w-fit shadow-xs">{value.icon}</div>
                      <h3 className="text-xs font-bold text-text-dark font-serif">{value.title}</h3>
                      <p className="text-[11px] text-text-muted leading-relaxed">{value.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Fine engraved details in exhibit box */}
          <div className="border-t border-border-stone/40 pt-4 flex items-center justify-between text-[9px] font-mono text-text-muted tracking-wider">
            <span>EXHIBIT NO. DJ-01</span>
            <span>MUSEUM OF INNOVATIVE DESIGN</span>
          </div>
        </div>
      </div>

      {/* Footer sign */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        &copy; {new Date().getFullYear()} Daanish Jain. Exhibited with premium typography.
      </div>
    </div>
  );
}
