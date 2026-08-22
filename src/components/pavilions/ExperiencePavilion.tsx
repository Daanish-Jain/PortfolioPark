"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Briefcase, GraduationCap, Award, Play } from "lucide-react";
import StatsCounter from "../StatsCounter";

interface ExperiencePavilionProps {
  onBack: () => void;
}

export default function ExperiencePavilion({ onBack }: ExperiencePavilionProps) {
  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-stone-cream font-sans bg-wood-pattern flex flex-col justify-between">
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // EXPERIENCE PAVILION
        </span>
      </div>

      {/* Main Experience Layout */}
      <div className="max-w-6xl w-full mx-auto my-12 grid grid-cols-1 lg:grid-cols-3 gap-8 z-10 items-stretch">
        
        {/* Left Side: Summary & Key Metrics */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">{"// NUMERICAL LOGS"}</span>
              <h2 className="text-3xl font-serif text-text-dark">Metrics Core</h2>
              <p className="text-xs text-text-muted leading-relaxed">
                Quantitative tracking of projects, leadership, and research outputs compiled during the academic track.
              </p>
            </div>

            {/* Metrics list */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: "Projects Completed", value: 12, suffix: "+" },
                { label: "Research Posts", value: 2, suffix: "" },
                { label: "Leadership Roles", value: 3, suffix: "" },
                { label: "Tools Mastered", value: 20, suffix: "+" }
              ].map((metric, i) => (
                <div key={i} className="p-4 bg-stone-cream rounded-xl border border-border-stone space-y-1">
                  <div className="text-2xl font-black text-royal-blue font-mono">
                    <StatsCounter value={metric.value} suffix={metric.suffix} />
                  </div>
                  <p className="text-[9px] uppercase font-mono text-text-muted tracking-wider leading-tight">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-stone-cream/60 border border-border-stone/60 rounded-xl mt-6">
            <h4 className="text-[10px] font-mono text-text-dark font-bold uppercase tracking-wider">
              Research Focus
            </h4>
            <p className="text-[10px] text-text-muted leading-relaxed mt-1">
              Evaluating the performance tradeoffs of Visual Transformer backbones against standard convolutional nets on restricted Edge devices.
            </p>
          </div>
        </div>

        {/* Right Side: Timeline of Internships & Positions */}
        <div className="lg:col-span-2 p-6 md:p-8 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2 pb-4 border-b border-border-stone/40">
              <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">{"// PHYSICAL STATIONS"}</span>
              <h3 className="text-2xl font-serif text-text-dark font-bold">Research & Career History</h3>
              <p className="text-xs text-text-muted">A timeline of positions and internships.</p>
            </div>

            {/* Timelines */}
            <div className="relative border-l border-border-stone pl-6 space-y-8 py-2">
              
              {/* IIT Delhi */}
              <div className="relative space-y-2">
                <div className="absolute top-1.5 -left-[29px] w-3.5 h-3.5 rounded-full bg-white border-2 border-royal-blue flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-royal-blue" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-text-dark font-serif flex items-center gap-1.5">
                    IoT Research Intern <span className="text-xs text-royal-blue">@ IIT Delhi</span>
                  </h4>
                  <span className="text-[9px] font-mono text-text-muted bg-stone-cream px-2 py-0.5 border border-border-stone rounded">
                    May 2025 - July 2025
                  </span>
                </div>
                <div className="text-xs text-text-muted space-y-2 leading-relaxed">
                  <p>
                    Collaborated on autonomous vehicle path detection pipelines inside the Computer Science department. Trained models to detect roadway vectors and lane deviations.
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] text-text-muted">
                    <li>Benchmarked model architectures in CARLA simulators to evaluate navigation confidence.</li>
                    <li>Connected simulated sensor feeds to ROS autopilot overrides.</li>
                  </ul>
                </div>
              </div>

              {/* B.Tech */}
              <div className="relative space-y-2">
                <div className="absolute top-1.5 -left-[29px] w-3.5 h-3.5 rounded-full bg-white border-2 border-soft-emerald flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-soft-emerald" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-text-dark font-serif flex items-center gap-1.5">
                    B.Tech Computer Science <span className="text-xs text-soft-emerald">@ CSE Department</span>
                  </h4>
                  <span className="text-[9px] font-mono text-text-muted bg-stone-cream px-2 py-0.5 border border-border-stone rounded">
                    2022 - Present
                  </span>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  Acquired extensive theoretical foundation in robotics path planning networks, deep learning algorithms, computer systems, and custom graphic renderings.
                </p>
              </div>

            </div>
          </div>

          <div className="text-[9px] font-mono text-text-muted border-t border-border-stone/40 pt-4 text-center">
            EXPERIENCE REGISTRY MODULE
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Experience Pavilion // Quantitative & Qualitative career log.
      </div>
    </div>
  );
}
