"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Navigation, AlertTriangle, Cpu, RefreshCw } from "lucide-react";
import { Github } from "@/components/SocialIcons";

interface TerraVisionRoverProps {
  onBack: () => void;
}

export default function TerraVisionRover({ onBack }: TerraVisionRoverProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStep, setActiveStep] = useState<"overview" | "pipeline" | "challenges">("overview");

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-stone-cream text-text-dark font-sans flex flex-col justify-between">
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Station Terminal
        </button>
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          RIDE VEHICLE // TERRAVISION DRONE ROVER
        </span>
      </div>

      {/* Main Interactive Screen */}
      <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-5 gap-8 z-10 items-stretch">
        
        {/* HUD Drone Live Feed Simulator */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-border-stone shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          {/* Header info */}
          <div className="flex items-center justify-between border-b border-border-stone/40 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-soft-emerald animate-pulse" />
              <span className="text-xs font-mono text-text-dark uppercase tracking-wider font-bold">DRONE-07 LIVE SIMULATOR FEED</span>
            </div>
            <span className="text-[10px] font-mono text-text-muted">45 FPS // Quantized FP16</span>
          </div>

          {/* Virtual Drone Flight View Screen */}
          <div className="my-6 flex-1 bg-stone-cream rounded-xl relative overflow-hidden border border-border-stone flex items-center justify-center">
            {/* Background elements moving to represent flight */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />

            {/* Simulated forest vector trees sliding past when isPlaying */}
            {isPlaying && (
              <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  animate={{ x: [-200, 600] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute bottom-6 text-soft-emerald/25"
                >
                  🌲
                </motion.div>
                <motion.div
                  animate={{ x: [500, -300] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 2 }}
                  className="absolute bottom-12 text-soft-emerald/15 text-2xl"
                >
                  🌲
                </motion.div>
              </div>
            )}

            {/* Flight Path Overlays */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {/* Dynamic Flight Vectors */}
              <motion.path
                d="M 150 250 Q 250 120 350 220 T 500 180"
                fill="none"
                stroke="#4F7DF3"
                strokeWidth="3.5"
                strokeDasharray="6,4"
                animate={isPlaying ? { strokeDashoffset: [-20, 0] } : {}}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              {/* Dynamic Segmentation boundaries */}
              <polygon points="100,280 200,160 300,160 400,280" fill="rgba(76, 175, 114, 0.12)" stroke="#4CAF72" strokeWidth="1.5" />
              <text x="210" y="150" fill="#4CAF72" className="text-[10px] font-mono tracking-widest font-bold">TRAVERSABLE PATH</text>

              {/* Dynamic obstacle alerts */}
              <circle cx="150" cy="180" r="18" fill="rgba(212, 164, 77, 0.15)" stroke="#D4A44D" strokeWidth="1.5" />
              <text x="142" y="184" fill="#D4A44D" className="text-[9px] font-mono font-bold">BARRIER</text>
            </svg>

            {/* Overlay Telemetry HUD */}
            <div className="absolute top-4 left-4 p-2 bg-white/90 border border-border-stone rounded-lg text-[9px] font-mono text-text-dark space-y-1 backdrop-blur-xs select-none">
              <div>ALTITUDE: 12.8M</div>
              <div>PITCH: +1.2°</div>
              <div>SPEED: 8.5 M/S</div>
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute bottom-4 right-4 p-2.5 bg-white border border-border-stone hover:border-royal-blue rounded-full shadow-sm flex items-center justify-center text-text-dark cursor-pointer"
            >
              {isPlaying ? (
                <span className="text-xs font-mono font-bold flex items-center gap-1.5"><RefreshCw className="w-3.5 h-3.5 animate-spin" /> PAUSE</span>
              ) : (
                <span className="text-xs font-mono font-bold flex items-center gap-1.5"><Play className="w-3.5 h-3.5" /> FLY</span>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
            <span>AUTOPILOT: {isPlaying ? "ACTIVE" : "ON STANDBY"}</span>
            <span>MODEL: MaskFormer/YOLOv8 Backbone</span>
          </div>
        </div>

        {/* Rover Documentation Console */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2 pb-4 border-b border-border-stone/40">
              <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">// PROJECT SPECIFICATION</span>
              <h3 className="text-2xl font-serif text-text-dark font-bold">TerraVision</h3>
              <p className="text-xs text-text-muted">Autonomous Flight Path Detection and Overrides</p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border-stone/40 text-xs">
              {(["overview", "pipeline", "challenges"] as const).map((step) => (
                <button
                  key={step}
                  onClick={() => setActiveStep(step)}
                  className={`pb-2 pr-4 font-mono uppercase tracking-wider cursor-pointer ${
                    activeStep === step
                      ? "text-royal-blue font-bold border-b-2 border-royal-blue"
                      : "text-text-muted hover:text-text-dark"
                  }`}
                >
                  {step}
                </button>
              ))}
            </div>

            {/* Content box */}
            <div className="space-y-4 text-xs md:text-sm text-text-muted leading-relaxed min-h-[160px]">
              {activeStep === "overview" && (
                <div className="space-y-3">
                  <p>
                    <strong>The Problem:</strong> Autonomous drones struggle to navigate dense, dynamic environments without pre-mapped coordinates.
                  </p>
                  <p>
                    <strong>The Solution:</strong> A deep learning pipeline leveraging panoptic segmentation combined with optical flow tracking to output 3D path vectors.
                  </p>
                </div>
              )}

              {activeStep === "pipeline" && (
                <div className="space-y-3">
                  <p>
                    <strong>Backbone:</strong> YOLOv8 for rapid object detection layered alongside MaskFormer models.
                  </p>
                  <p>
                    <strong>Output:</strong> Direct ROS autopilot flight override commands triggered on low-latency distance readings.
                  </p>
                </div>
              )}

              {activeStep === "challenges" && (
                <div className="space-y-3">
                  <p>
                    <strong>Edge Optimizations:</strong> High frame rate operations on limited hardware (NVIDIA Jetson Nano).
                  </p>
                  <p>
                    <strong>Fixes:</strong> Compiled model using TensorRT, 16-bit float quantization, achieving a 3.2x speedup.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-border-stone/40 pt-4 flex items-center justify-between">
            <a
              href="https://github.com/daanishjain/terravision"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-[11px] rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <Github className="w-3.5 h-3.5" /> Source Code
            </a>
            <span className="text-[10px] font-mono text-text-muted">ROVER LAB V.07</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        TerraVision Expedition // Drone automation showcase.
      </div>
    </div>
  );
}
