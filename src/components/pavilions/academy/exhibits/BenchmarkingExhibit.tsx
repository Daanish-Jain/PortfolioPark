"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Cpu, Gauge, Zap, CheckCircle2, Sliders, Shield, AlertTriangle } from "lucide-react";

export default function BenchmarkingExhibit() {
  const [selectedMetric, setSelectedMetric] = useState<"latency" | "accuracy" | "memory">("latency");
  const [selectedScenario, setSelectedScenario] = useState<number>(0);

  const modelComparisons = [
    {
      name: "ViT-Tiny (Vision Transformer)",
      category: "Attention Backbone",
      latencyMs: 13.8,
      latencyRating: "Fast (72.4 FPS)",
      accuracyPercent: 91.4,
      accuracyRating: "Superior Global Context",
      memoryMB: 28,
      memoryRating: "Compact Parameters",
      advantages: "Strong resilience against long-distance lane occlusions & shadows; models global road curvatures well.",
      tradeoff: "Higher compute spike on sudden texture gradients without FP16 quantization."
    },
    {
      name: "ResNet-18 Backbone",
      category: "Deep Convolutional",
      latencyMs: 11.2,
      latencyRating: "Very Fast (89.2 FPS)",
      accuracyPercent: 87.8,
      accuracyRating: "Good Local Edges",
      memoryMB: 44,
      memoryRating: "Moderate Weights",
      advantages: "Consistent inference speed and mature hardware optimization on embedded GPUs.",
      tradeoff: "Vulnerable to discontinuous lane markings in high solar backlighting scenarios."
    },
    {
      name: "MobileNet-V3 Small",
      category: "Lightweight Edge CNN",
      latencyMs: 7.4,
      latencyRating: "Ultra Fast (135 FPS)",
      accuracyPercent: 82.3,
      accuracyRating: "Adequate Baseline",
      memoryMB: 12,
      memoryRating: "Minimal Memory",
      advantages: "Extremely low power envelope suitable for micro IoT edge controllers.",
      tradeoff: "Lower precision on sharp curves and heavy rain reflections."
    },
    {
      name: "Custom Hybrid Edge-Net",
      category: "Experimental IITD Pipeline",
      latencyMs: 10.5,
      latencyRating: "Optimal (95.2 FPS)",
      accuracyPercent: 90.1,
      accuracyRating: "High Empirical Balance",
      memoryMB: 22,
      memoryRating: "Edge Optimized",
      advantages: "Combines early conv layers for local edge extraction with lightweight multi-head attention.",
      tradeoff: "Requires custom TensorRT engine compilation for target edge hardware."
    }
  ];

  const scenarioBenchmarks = [
    {
      title: "Solar Glare & Direct Backlight",
      description: "Sun directly facing camera lens causing extreme contrast washout on lane vectors.",
      finding: "Attention backbones preserved lane center trajectory with only 2.1% confidence drop, whereas standard CNNs drifted when contrast dropped.",
      robustness: "High Resilience"
    },
    {
      title: "Adverse Rain & Ground Reflections",
      description: "Wet asphalt creating mirror reflections of streetlights and vehicle headlights.",
      finding: "Temporal multi-frame smoothing combined with confidence gating prevented false lane splits during standing water transitions.",
      robustness: "Robust with Gating"
    },
    {
      title: "Sudden Curved Highway Merges",
      description: "High-speed lane splitting and discontinuous dashed markings on highway off-ramps.",
      finding: "Polynomial 3rd-order spline interpolation accurately bridged up to 15-meter gaps in dashed paint markings.",
      robustness: "Full Track Lock"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Exhibit Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8D2C4]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#8A5A36] uppercase bg-[#EFE8DC] px-2.5 py-0.5 rounded border border-[#D8D2C4]">
              EXHIBIT IV // BENCHMARKING & EVALUATION
            </span>
            <span className="text-[10px] font-mono text-[#6E685C]">Empirical Laboratory Findings</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2A2621] mt-1">Model Benchmarking Display</h3>
          <p className="text-xs text-[#6E685C] max-w-xl">
            A research presentation comparing architectural trade-offs between Vision Transformers and Convolutional backbones for real-time edge inference.
          </p>
        </div>

        {/* Metric Selector */}
        <div className="flex items-center gap-1 bg-[#FAF6EE] p-1 rounded-xl border border-[#D5C6B0] self-start sm:self-auto">
          {[
            { id: "latency", label: "Latency (ms)", icon: Zap },
            { id: "accuracy", label: "Accuracy (%)", icon: Gauge },
            { id: "memory", label: "Memory (MB)", icon: Cpu }
          ].map((m) => {
            const Icon = m.icon;
            const isSelected = selectedMetric === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMetric(m.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#2A2621] text-white font-bold shadow-sm"
                    : "text-[#6E685C] hover:text-[#2A2621]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Benchmarking Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols): Comparative Architecture Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8476]">
              Architectures Evaluated in CARLA Test Suite
            </span>
            <span className="text-[10px] font-mono text-[#8A5A36]">
              Sorted by Metric Focus
            </span>
          </div>

          <div className="space-y-3">
            {modelComparisons.map((model, idx) => {
              const barPercent =
                selectedMetric === "latency"
                  ? (model.latencyMs / 20) * 100
                  : selectedMetric === "accuracy"
                  ? (model.accuracyPercent / 100) * 100
                  : (model.memoryMB / 50) * 100;

              const metricValueDisplay =
                selectedMetric === "latency"
                  ? `${model.latencyMs} ms`
                  : selectedMetric === "accuracy"
                  ? `${model.accuracyPercent}%`
                  : `${model.memoryMB} MB`;

              const metricRatingDisplay =
                selectedMetric === "latency"
                  ? model.latencyRating
                  : selectedMetric === "accuracy"
                  ? model.accuracyRating
                  : model.memoryRating;

              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#D5CEC2] shadow-sm hover:border-[#8A5A36] transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2">
                    <div>
                      <h4 className="text-sm font-serif font-bold text-[#2A2621]">{model.name}</h4>
                      <span className="text-[10px] font-mono text-[#8A5A36]">{model.category}</span>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-mono font-bold text-[#2A2621]">{metricValueDisplay}</span>
                      <span className="text-[10px] font-mono text-[#6E685C] block">{metricRatingDisplay}</span>
                    </div>
                  </div>

                  {/* Visual Bar */}
                  <div className="w-full h-2 bg-[#F0EAE1] rounded-full overflow-hidden my-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${barPercent}%` }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className={`h-full rounded-full ${
                        selectedMetric === "latency"
                          ? "bg-gradient-to-r from-emerald-500 to-[#3B6FD8]"
                          : selectedMetric === "accuracy"
                          ? "bg-gradient-to-r from-[#D4A44D] to-[#8A5A36]"
                          : "bg-gradient-to-r from-[#3E5B45] to-[#4F7DF3]"
                      }`}
                    />
                  </div>

                  {/* Qualitative Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[11px] text-[#4A453C]">
                    <div className="bg-[#FAF8F4] p-2 rounded border border-[#EDE5D6]">
                      <strong className="text-[10px] font-mono text-[#3E5B45] uppercase block">Strength:</strong>
                      <p className="leading-tight mt-0.5">{model.advantages}</p>
                    </div>
                    <div className="bg-[#FAF8F4] p-2 rounded border border-[#EDE5D6]">
                      <strong className="text-[10px] font-mono text-[#A87232] uppercase block">Trade-off:</strong>
                      <p className="leading-tight mt-0.5">{model.tradeoff}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Scenario Case Studies */}
        <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#D5C6B0] flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-[#E0D4C0]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8A5A36]" />
              <h4 className="text-sm font-serif font-bold text-[#2A2621]">Stress Test Scenarios</h4>
            </div>

            <div className="space-y-2 mt-3">
              {scenarioBenchmarks.map((scen, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedScenario(idx)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedScenario === idx
                      ? "bg-white border-[#8A5A36] shadow-sm ring-1 ring-[#8A5A36]"
                      : "bg-[#F4EDE0] border-[#E0D4C0] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-serif font-bold text-[#2A2621]">{scen.title}</span>
                    <span className="text-[9px] font-mono text-[#3E5B45] bg-[#E7EFE9] px-1.5 py-0.5 rounded border border-[#C2DBC6]">
                      {scen.robustness}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E685C] mt-1 line-clamp-2">{scen.description}</p>
                </button>
              ))}
            </div>

            {/* Selected Scenario Insight Box */}
            <div className="mt-4 p-3 bg-white rounded-xl border border-[#D5C6B0] space-y-1.5">
              <span className="text-[10px] font-mono text-[#8A5A36] uppercase font-bold tracking-wider block">
                Empirical Observation:
              </span>
              <p className="text-xs text-[#4A453C] leading-relaxed">
                {scenarioBenchmarks[selectedScenario].finding}
              </p>
            </div>
          </div>

          <div className="p-3 bg-[#EFE8DC] rounded-xl border border-[#D8CEBE] text-[10px] font-mono text-[#6E685C] leading-relaxed">
            💡 <strong>Key Takeaway:</strong> In embedded robotics, highest raw accuracy is meaningless if inference latency causes trajectory overshoot. Quantized attention backbones provided the best Pareto efficiency.
          </div>
        </div>

      </div>
    </div>
  );
}
