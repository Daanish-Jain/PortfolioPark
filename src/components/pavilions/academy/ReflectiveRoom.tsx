"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Scale, Wrench, ArrowLeft, ArrowRight, Sparkles, BookOpen, Train } from "lucide-react";

interface ReflectiveRoomProps {
  onBackToChamber: () => void;
  onGoToLibrary: () => void;
  onGoToCourtyard: () => void;
}

export default function ReflectiveRoom({ onBackToChamber, onGoToLibrary, onGoToCourtyard }: ReflectiveRoomProps) {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const reflections = [
    {
      number: "01",
      pillar: "Research",
      title: "Investigating Problems Systematically",
      icon: Compass,
      color: "#8A5A36",
      quote: "Research is the discipline of decomposing an open-ended unknown into measurable, falsifiable hypotheses.",
      text: "At IIT Delhi, I learned how to move past intuitive guessing. When a vision model fails on a wet road or under harsh solar glare, the solution isn't to randomly adjust hyperparameters — it is to formulate isolated tests, isolate failure variables, and study the underlying mechanics systematically."
    },
    {
      number: "02",
      pillar: "Evaluation",
      title: "Thinking in Trade-offs & Pareto Curves",
      icon: Scale,
      color: "#C9A84C",
      quote: "In robotics, accuracy without latency awareness is not just inefficient — it is dangerous.",
      text: "Benchmarking multiple model architectures taught me that no single algorithm is objectively 'the best'. A massive neural net with 99% accuracy is useless if its 70ms inference delay causes a vehicle to drift off-track. True engineering maturity is finding the Pareto frontier where latency, memory, and accuracy harmoniously align."
    },
    {
      number: "03",
      pillar: "Engineering",
      title: "Translating Theory into Working Systems",
      icon: Wrench,
      color: "#3E5B45",
      quote: "Academic models only become meaningful when they interact gracefully with real-time control loops.",
      text: "The bridge between a deep learning checkpoint and an autopilot command is where engineering happens. Integrating perception models into ROS 2 nodes, handling sensor dropout, and enforcing fail-safe overrides proved that building resilient software requires rigor across every layer of the stack."
    }
  ];

  return (
    <div className="max-w-5xl w-full mx-auto space-y-8 animate-fadeIn">
      
      {/* Reflective Room Header Banner */}
      <div className="text-center space-y-3 py-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF3E8] border border-[#D4AF37] text-[10px] font-mono uppercase tracking-widest text-[#8A5A36]">
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          <span>REFLECTIVE GALLERY // FINAL CHAMBER</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2A2621]">
          What The Experience Taught Me
        </h2>
        <p className="text-xs text-[#6E685C] max-w-xl mx-auto leading-relaxed">
          Three enduring engineering principles forged through hands-on research, model evaluation, and autonomous systems development at IIT Delhi.
        </p>
      </div>

      {/* The 3 Carved Stone & Brass Tablet Exhibits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reflections.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = activeCard === idx;

          return (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              onClick={() => setActiveCard(isSelected ? null : idx)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-white border-[#8A5A36] shadow-lg ring-2 ring-[#C9A84C]/40"
                  : "bg-gradient-to-b from-[#FFFDF9] to-[#F7F2EA] border-[#DDD5C7] hover:border-[#8A5A36] hover:bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#EAE1D2]">
                  <span className="text-2xl font-serif font-bold text-[#8A5A36]">
                    {item.number}
                  </span>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8476] block">
                    Pillar: {item.pillar}
                  </span>
                  <h3 className="text-base font-serif font-bold text-[#2A2621] mt-1">
                    {item.title}
                  </h3>
                  
                  <blockquote className="text-xs text-[#8A5A36] italic font-serif my-3 bg-[#FAF5EC] p-3 rounded-lg border border-[#EDE2D0]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  <p className="text-xs text-[#4A453C] leading-relaxed mt-2">
                    {item.text}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#EAE1D2] flex items-center justify-between text-[10px] font-mono text-[#8A5A36]">
                <span>Pillar Complete</span>
                <span className="w-2 h-2 rounded-full bg-[#3E5B45]" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Options Out of the Reflective Gallery */}
      <div className="p-6 rounded-2xl bg-[#FAF7F0] border border-[#D5C6B0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={onBackToChamber}
          className="px-4 py-2 text-xs font-mono rounded-xl bg-white border border-[#D5CEC2] hover:border-[#8A5A36] text-[#2A2621] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>← Return to Research Chamber</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onGoToLibrary}
            className="px-4 py-2 text-xs font-mono rounded-xl bg-white border border-[#D5CEC2] hover:border-[#3B6FD8] text-[#2A2621] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#3B6FD8]" />
            <span>Visit Academy Library</span>
          </button>

          <button
            onClick={onGoToCourtyard}
            className="px-4 py-2 text-xs font-mono rounded-xl bg-[#2A2621] text-white hover:bg-[#444] flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Train className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>Academy Station & Exit →</span>
          </button>
        </div>
      </div>

    </div>
  );
}
