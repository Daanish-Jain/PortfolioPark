"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Cpu, Crosshair, CheckCircle2, ArrowDown, ChevronRight, Layers, Zap, Sliders, ShieldAlert } from "lucide-react";

export default function VisionPipelineExhibit() {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      id: 0,
      step: "01",
      name: "Input Ingestion",
      icon: Camera,
      tag: "Raw Sensor Feeds",
      color: "#3B6FD8",
      summary: "High-resolution monocular front camera stream synchronized with synthetic LiDAR point clouds.",
      details: [
        "Ingests 1920×1080 RGB frames at 30 FPS from the virtual CARLA test vehicle.",
        "Normalizes pixel tensors and applies real-time data augmentations to simulate camera lens flare and sensor noise.",
        "Passes frame buffer to memory-mapped ROS shared memory to prevent IO bottlenecks."
      ],
      metrics: [
        { label: "Input Resolution", value: "1920 × 1080 px" },
        { label: "Frame Rate", value: "30 Hz Synchronized" },
        { label: "Memory Transfer", value: "< 1.2 ms" }
      ]
    },
    {
      id: 1,
      step: "02",
      name: "Feature Backbone",
      icon: Cpu,
      tag: "Neural Architecture",
      color: "#C9A84C",
      summary: "Lightweight Vision Transformer (ViT) & Convolutional feature extractors for edge devices.",
      details: [
        "Benchmarks compact attention backbones against standard MobileNet/ResNet convolutional layers.",
        "Applies multi-scale attention heads to capture both long-range roadway geometry and fine-grained lane markings.",
        "Quantized with FP16 precision using TensorRT for embedded on-board accelerators."
      ],
      metrics: [
        { label: "Architecture", value: "ViT-Tiny / ResNet-18" },
        { label: "Inference Latency", value: "13.8 ms / frame" },
        { label: "Parameter Count", value: "5.7 Million" }
      ]
    },
    {
      id: 2,
      step: "03",
      name: "Prediction Engine",
      icon: Crosshair,
      tag: "Vector & Box Head",
      color: "#3E5B45",
      summary: "Simultaneous extraction of lane boundary splines, obstacle bounding vectors, and confidence logits.",
      details: [
        "Fits 3rd-order polynomial curves to identify left, center, and right lane boundaries.",
        "Performs 3D bounding box regression and velocity estimation for surrounding vehicles and pedestrians.",
        "Emits confidence scores and flag warnings for degraded visibility or occluded markings."
      ],
      metrics: [
        { label: "Detection mAP", value: "89.4%" },
        { label: "Spline Curvature Error", value: "±0.03 m" },
        { label: "Active Tracking Count", value: "12 Objects" }
      ]
    },
    {
      id: 3,
      step: "04",
      name: "Evaluation & Control",
      icon: CheckCircle2,
      tag: "Safety & ROS Bridge",
      color: "#8A5A36",
      summary: "Trajectory safety verification against vehicle kinematics, dispatching steering angles to ROS.",
      details: [
        "Validates predicted trajectory against vehicle speed, maximum steering rate, and collision envelopes.",
        "Generates PID control parameters to adjust steering angle and throttle in closed-loop CARLA simulation.",
        "Triggers fail-safe override if confidence drops below safety threshold (0.85)."
      ],
      metrics: [
        { label: "Trajectory Margin", value: "> 1.5 m safe" },
        { label: "Steering PID Loop", value: "50 Hz Update" },
        { label: "Fail-safe Latency", value: "< 5 ms" }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Exhibit Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8D2C4]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#3E5B45] uppercase bg-[#E7EFE9] px-2.5 py-0.5 rounded border border-[#C2DBC6]">
              EXHIBIT III // PIPELINE INSTRUMENT
            </span>
            <span className="text-[10px] font-mono text-[#6E685C]">IIT Delhi Perception Flow</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2A2621] mt-1">Computer Vision Pipeline</h3>
          <p className="text-xs text-[#6E685C] max-w-xl">
            An interactive physical instrument detailing the transformation from raw simulated camera streams into vehicle trajectory decisions. Step through each stage to inspect the internal mechanics.
          </p>
        </div>

        {/* Active Stage Indicator */}
        <div className="text-xs font-mono text-[#6E685C] bg-[#FAF6EE] px-3 py-1 rounded-full border border-[#D5C6B0] self-start sm:self-auto">
          Active Stage: <strong className="text-[#2A2621]">0{activeStage + 1} / 04</strong>
        </div>
      </div>

      {/* Interactive Pipeline Display */}
      <div className="rounded-2xl border border-[#D5CEC2] bg-[#FAF7F0] p-6 md:p-8 shadow-sm">
        
        {/* The 4-Stage Connected Process Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = activeStage === idx;

            return (
              <motion.div
                key={stage.id}
                whileHover={{ y: -2 }}
                onClick={() => setActiveStage(idx)}
                className={`p-5 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-[#2A2621] shadow-md ring-2 ring-[#C9A84C]/40"
                    : "bg-[#F5F0E6] border-[#DDD5C7] hover:border-[#8A5A36] hover:bg-white"
                }`}
              >
                {/* Stage Header */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#6E685C]">
                      STAGE {stage.step}
                    </span>
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                  </div>

                  <div className="mt-3 flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: stage.color }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-serif font-bold text-[#2A2621]">{stage.name}</h4>
                      <span className="text-[10px] font-mono text-[#8C8476]">{stage.tag}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#6E685C] mt-3 line-clamp-2 leading-relaxed">
                    {stage.summary}
                  </p>
                </div>

                {/* Stage Footer Status */}
                <div className="mt-4 pt-2.5 border-t border-[#EAE1D2] flex items-center justify-between text-[10px] font-mono">
                  <span className={isSelected ? "font-bold text-[#2A2621]" : "text-[#8C8476]"}>
                    {isSelected ? "● Inspected" : "Click to view"}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#8C8476]" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Stage Deep-Dive Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-6 p-6 rounded-xl bg-white border border-[#D5C6B0] shadow-sm"
          >
            {/* Stage Title Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EAE1D2] gap-2">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: stages[activeStage].color }}
                >
                  {React.createElement(stages[activeStage].icon, { className: "w-5 h-5" })}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A5A36]">
                    STAGE {stages[activeStage].step} DEEP DIVE // {stages[activeStage].tag}
                  </span>
                  <h4 className="text-lg font-serif font-bold text-[#2A2621]">
                    {stages[activeStage].name}
                  </h4>
                </div>
              </div>

              {/* Stage Navigation Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  disabled={activeStage === 0}
                  onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
                  className="px-2.5 py-1 text-xs font-mono rounded bg-[#F5F0E6] text-[#2A2621] disabled:opacity-30 hover:bg-[#EAE1D2] cursor-pointer"
                >
                  ← Prev Stage
                </button>
                <button
                  disabled={activeStage === stages.length - 1}
                  onClick={() => setActiveStage(Math.min(stages.length - 1, activeStage + 1))}
                  className="px-2.5 py-1 text-xs font-mono rounded bg-[#2A2621] text-white disabled:opacity-30 hover:bg-[#444] cursor-pointer"
                >
                  Next Stage →
                </button>
              </div>
            </div>

            {/* Stage Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-5">
              
              {/* Left Column: Technical Context */}
              <div className="lg:col-span-2 space-y-3">
                <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">
                  Implementation Methodologies & Architecture
                </span>
                <p className="text-xs text-[#4A453C] leading-relaxed">
                  {stages[activeStage].summary}
                </p>

                <div className="space-y-2 pt-1">
                  {stages[activeStage].details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#4A453C] bg-[#FAF8F4] p-3 rounded-lg border border-[#EDE5D6]">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 bg-[#8A5A36] shrink-0" />
                      <p className="leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Empirical Metrics Plaque */}
              <div className="p-4 rounded-xl bg-[#FAF5EC] border border-[#E0D4C0] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#8A5A36] uppercase font-bold tracking-wider block mb-3">
                    Stage Benchmark Metrics
                  </span>
                  <div className="space-y-3">
                    {stages[activeStage].metrics.map((metric, idx) => (
                      <div key={idx} className="p-2.5 bg-white rounded-lg border border-[#EDE2D0]">
                        <span className="text-[9px] font-mono text-[#8C8476] uppercase block">
                          {metric.label}
                        </span>
                        <strong className="text-sm font-mono text-[#2A2621] block mt-0.5">
                          {metric.value}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[9px] font-mono text-[#8C8476] mt-4 pt-2 border-t border-[#EAE1D2] text-center">
                  Verified in CARLA Simulator & ROS 2 Nodes
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
