"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Terminal, Layers, Database, ArrowLeft, ArrowUpRight, Code, HelpCircle } from "lucide-react";

interface TechDetails {
  category: string;
  useCase: string;
  projects: string[];
  funFact: string;
}

const TECH_DATA: Record<string, TechDetails> = {
  "Python": {
    category: "Languages",
    useCase: "Deep learning path segmentation & ROS navigation overrides.",
    projects: ["TerraVision Path Detection", "SentinelDesk Multi-Agent dispatchers"],
    funFact: "My entry point to compiling image arrays and geometric projections."
  },
  "PyTorch": {
    category: "AI & ML",
    useCase: "Training MaskFormer and custom YOLO segmentation layers.",
    projects: ["TerraVision Video Pipeline"],
    funFact: "Often spends nights waiting for GPU batches to converge."
  },
  "YOLOv8": {
    category: "AI & ML",
    useCase: "Real-time edge-device classification at 45+ FPS.",
    projects: ["TerraVision Path Detection"],
    funFact: "Extremely fast object detection backbone for edge platforms like Jetson."
  },
  "MaskFormer": {
    category: "AI & ML",
    useCase: "Panoptic semantic segmentation of dynamic flight barriers.",
    projects: ["TerraVision Path Detection"],
    funFact: "Combines semantic and instance segmentation using mask classification."
  },
  "React": {
    category: "Web Frontend",
    useCase: "Component architectures, real-time map controls, and dashboards.",
    projects: ["SentinelDesk Emergency Command", "VendorBridge ERP Hub"],
    funFact: "Pairing React with Framer Motion makes web interactions feel like physical animations."
  },
  "Next.js": {
    category: "Web Framework",
    useCase: "Serverless deployments, RAG vector fetching, and secure dashboard structures.",
    projects: ["SentinelDesk Emergency Command", "VendorBridge ERP Hub"],
    funFact: "Next.js routing powers the seamless spatial travel transitions of this portfolio."
  },
  "Node.js": {
    category: "Web Backend",
    useCase: "Scalable WebSocket relays and JWT session control handlers.",
    projects: ["SentinelDesk Emergency Command", "VendorBridge ERP Hub"],
    funFact: "Asynchronous I/O is perfect for multi-agent disaster warnings."
  },
  "MongoDB": {
    category: "Database",
    useCase: "Unstructured telemetry event streams and emergency dispatch logs.",
    projects: ["SentinelDesk Disaster Hub"],
    funFact: "NoSQL matches the unpredictable metadata patterns of real-world distress signals."
  },
  "C++": {
    category: "Languages",
    useCase: "Performance bottlenecks, low-level vision array sweeps, and ROS client integrations.",
    projects: ["IIT Delhi autonomous flight benchmarks"],
    funFact: "Pointers and memory allocations keep code fast and lightweight."
  }
};

interface TechPavilionProps {
  onBack: () => void;
}

export default function TechPavilion({ onBack }: TechPavilionProps) {
  const [selectedTech, setSelectedTech] = useState<string>("Python");

  const techKeys = Object.keys(TECH_DATA);

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-[#FAF9F5] text-text-dark font-sans flex flex-col justify-between">
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // TECHNOLOGY PAVILION
        </span>
      </div>

      {/* Main Glass Exhibition Chamber */}
      <div className="max-w-6xl w-full mx-auto my-12 grid grid-cols-1 lg:grid-cols-5 gap-8 z-10 items-stretch">
        
        {/* Hologram/Floating Tech Selection Console */}
        <div className="lg:col-span-3 p-6 md:p-8 rounded-2xl bg-white border border-border-stone shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">// SELECT A TECHNOLOGY MODULE</span>
            <h2 className="text-3xl font-serif text-text-dark tracking-tight">Interactive Holograms</h2>
            <p className="text-xs text-text-muted max-w-lg leading-relaxed">
              Each module floats independently in the pavilion. Click on a device panel to projects powered by it, implementation summaries, and design notes.
            </p>
          </div>

          {/* Hologram Floating grid panel */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-8">
            {techKeys.map((tech, index) => {
              const isSelected = selectedTech === tech;
              return (
                <motion.button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={`p-4 rounded-xl border text-left transition-all relative flex flex-col justify-between h-28 cursor-pointer ${
                    isSelected
                      ? "border-royal-blue bg-royal-blue/5 shadow-xs"
                      : "border-border-stone bg-white hover:border-border-stone/85 hover:bg-stone-cream/30"
                  }`}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
                      Module {index + 1}
                    </span>
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-royal-blue animate-ping" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-sm font-serif font-bold text-text-dark">{tech}</h4>
                    <span className="text-[9px] uppercase font-mono text-text-muted tracking-wider block">
                      {TECH_DATA[tech].category}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="text-[10px] font-mono text-text-muted border-t border-border-stone/40 pt-4 flex justify-between">
            <span>PAVILION SEC. A // FLOATING CORE</span>
            <span>SYSTEM STABLE // 99.98% uptime</span>
          </div>
        </div>

        {/* Detailed Showcase Console */}
        <div className="lg:col-span-2 p-6 md:p-8 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {selectedTech && (
              <motion.div
                key={selectedTech}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 flex-1 flex flex-col justify-center"
              >
                <div className="space-y-2 pb-4 border-b border-border-stone/40">
                  <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest block">
                    {TECH_DATA[selectedTech].category}
                  </span>
                  <h3 className="text-2xl font-serif text-text-dark font-bold">{selectedTech}</h3>
                </div>

                {/* Primary Use Case */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase font-bold text-text-dark flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5 text-royal-blue" /> Primary Use Case
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {TECH_DATA[selectedTech].useCase}
                  </p>
                </div>

                {/* Projects Built Using It */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase font-bold text-text-dark flex items-center gap-1.5">
                    <ArrowUpRight className="w-3.5 h-3.5 text-soft-emerald" /> Featured Implementations
                  </h4>
                  <ul className="space-y-1.5">
                    {TECH_DATA[selectedTech].projects.map((proj, i) => (
                      <li key={i} className="text-xs text-text-muted flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-soft-emerald" /> {proj}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Fun Fact / Anecdote */}
                <div className="p-4 bg-stone-cream rounded-xl border border-border-stone space-y-1.5">
                  <h4 className="text-[10px] font-mono uppercase font-bold text-text-dark flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-warm-gold" /> Pavilion Log Note
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed italic">
                    &ldquo;{TECH_DATA[selectedTech].funFact}&rdquo;
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-[9px] font-mono text-text-muted border-t border-border-stone/40 pt-4 text-center">
            DEVICE SPECIFICATIONS // CORE STACK
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Future Technology Pavilion // Engineered for clean and modular layout.
      </div>
    </div>
  );
}
