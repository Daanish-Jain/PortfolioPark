"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Folder, FolderOpen, FileText, ChevronRight, X, Sparkles, BookCheck, Bookmark, Search } from "lucide-react";

export default function ResearchArchiveExhibit() {
  const [selectedFolder, setSelectedFolder] = useState<number | null>(0);

  const archiveFolders = [
    {
      id: 0,
      code: "IITD-DOC-01",
      title: "Literature Review & Prior Art",
      category: "Theoretical Foundation",
      stamp: "APPROVED // ARCHIVED",
      summary: "Systematic survey of edge-computing vision backbones, lane detection architectures, and real-time autopilot pipelines.",
      contents: [
        "Studied foundational papers on spatial transformer networks, PolyLaneNet, and lightweight Vision Transformers (MobileViT, TinyViT).",
        "Identified key limitation in standard CNNs: difficulty capturing long-distance vanishing point constraints without heavy receptive field expansion.",
        "Synthesized benchmark metrics from CVPR and ECCV autonomous vehicle perception tracks to structure the experimental methodology."
      ],
      keywords: ["Vision Transformers", "PolyLaneNet", "Spatial Attention", "Edge Inference"]
    },
    {
      id: 1,
      code: "IITD-DOC-02",
      title: "Research Methodology & Simulation Setup",
      category: "Experimental Design",
      stamp: "METHODOLOGY VERIFIED",
      summary: "Closed-loop simulation-in-the-loop framework coupling CARLA 0.9.14 simulator with ROS 2 perception nodes.",
      contents: [
        "Constructed virtual sensor harness capturing calibrated RGB front camera feeds (FOV 90°) and synchronized point-cloud LiDAR.",
        "Established isolated test loops across 3 distinct CARLA Town maps with procedural traffic density and variable pedestrian crossings.",
        "Created standardized evaluation harness recording per-frame latency, spline deviation from ground truth, and memory allocation."
      ],
      keywords: ["CARLA 0.9.14", "ROS 2 Galactic", "Closed-Loop Harness", "Sensor Calibrations"]
    },
    {
      id: 2,
      code: "IITD-DOC-03",
      title: "Experiments & Dataset Generation",
      category: "Data & Edge Cases",
      stamp: "DATASET CATALOGUED",
      summary: "Curated dataset of 15,000+ annotated synthetic driving frames featuring extreme lighting and road degradation.",
      contents: [
        "Generated multi-condition test splits: solar glare, dusk transitions, standing water reflections, and occluded painted markings.",
        "Implemented data augmentations mimicking optical lens flare, thermal sensor noise, and motion blur during high-speed cornering.",
        "Validated annotation consistency through automated spline ground-truth extraction from CARLA map road topologies."
      ],
      keywords: ["15k Frames", "Synthetic Ground Truth", "Solar Glare", "Adverse Weather"]
    },
    {
      id: 3,
      code: "IITD-DOC-04",
      title: "Model Evaluation & Trade-off Analysis",
      category: "Benchmarking",
      stamp: "QUANTITATIVE AUDIT",
      summary: "Empirical benchmarking of 4 model families under varying TensorRT quantization schemes and power constraints.",
      contents: [
        "Evaluated inference throughput (FPS), peak GPU VRAM consumption, and trajectory polynomial coefficient errors.",
        "FP16 quantization reduced latency by 42% with negligible degradation in boundary curvature precision.",
        "Established that model accuracy without latency consideration leads to control instability at speeds exceeding 50 km/h."
      ],
      keywords: ["TensorRT FP16", "Throughput Profiling", "VRAM Budget", "Polynomial Error"]
    },
    {
      id: 4,
      code: "IITD-DOC-05",
      title: "Observations & Failure Modes",
      category: "Empirical Insights",
      stamp: "FIELD NOTES LOGGED",
      summary: "Detailed logs of model failure edge cases, false positive triggers, and trajectory recovery dynamics.",
      contents: [
        "Documented split-second tracking drops during sudden transitions from deep shadows to unshaded bright asphalt.",
        "Observed that adding temporal multi-frame memory buffers eliminated 88% of spurious lane-shift predictions.",
        "Identified trade-offs between model confidence thresholds and autopilot override reaction times."
      ],
      keywords: ["Shadow Transition", "Temporal Smoothing", "Override Safeguards", "Edge Cases"]
    },
    {
      id: 5,
      code: "IITD-DOC-06",
      title: "Final Findings & Engineering Conclusions",
      category: "Synthesis & Learnings",
      stamp: "FINAL RESEARCH SYNTHESIS",
      summary: "Consolidated engineering conclusions for deploying reliable perception pipelines on resource-constrained robotics platforms.",
      contents: [
        "Lightweight hybrid architectures (early convolutions + compact attention) offer the highest reliability-to-compute ratio.",
        "Simulation-in-the-loop workflows enable rapid iterative debugging of safety-critical perception components before physical deployment.",
        "Formulated key personal principles for systematic engineering research that continue to guide my subsequent software and AI builds."
      ],
      keywords: ["Hybrid Architecture", "Pareto Optimal", "Safety-Critical AI", "Engineering Rigor"]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Exhibit Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8D2C4]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#8A5A36] uppercase bg-[#EFE8DC] px-2.5 py-0.5 rounded border border-[#D8D2C4]">
              EXHIBIT V // RESEARCH ARCHIVE
            </span>
            <span className="text-[10px] font-mono text-[#6E685C]">Historical Dossiers</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2A2621] mt-1">Archival Research Cabinet</h3>
          <p className="text-xs text-[#6E685C] max-w-xl">
            A brass-bound academic archive containing categorized research dossiers from the IIT Delhi internship. Explore the literature, datasets, and final conclusions.
          </p>
        </div>

        <div className="text-xs font-mono text-[#6E685C] bg-[#FAF6EE] px-3 py-1 rounded-full border border-[#D5C6B0] self-start sm:self-auto">
          Archived Dossiers: <strong className="text-[#2A2621]">06 Files</strong>
        </div>
      </div>

      {/* Wooden Archival Cabinet Structure */}
      <div className="rounded-2xl border border-[#C9B89E] bg-gradient-to-b from-[#F7F2E9] to-[#EAE0D2] p-6 md:p-8 shadow-sm">
        
        {/* Dossier Tabs / Folder Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {archiveFolders.map((folder, idx) => {
            const isSelected = selectedFolder === idx;

            return (
              <motion.div
                key={folder.id}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedFolder(idx)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#FFFDF9] border-[#8A5A36] shadow-md ring-2 ring-[#C9A84C]/40"
                    : "bg-[#FBF8F2] border-[#DDD5C7] hover:border-[#8A5A36] hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center gap-1.5 text-[#8A5A36]">
                      {isSelected ? <FolderOpen className="w-4 h-4 text-[#8A5A36]" /> : <Folder className="w-4 h-4 text-[#A88258]" />}
                      <span className="text-[10px] font-mono font-bold tracking-wider">{folder.code}</span>
                    </div>
                    <span className="text-[9px] font-mono text-[#8C8476] bg-[#F0E8DC] px-1.5 py-0.5 rounded border border-[#E0D4C0]">
                      {folder.category}
                    </span>
                  </div>

                  <h4 className="text-xs font-serif font-bold text-[#2A2621] mt-1">{folder.title}</h4>
                  <p className="text-[11px] text-[#6E685C] mt-1 line-clamp-2 leading-relaxed">
                    {folder.summary}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#EAE1D2] flex items-center justify-between text-[10px] font-mono text-[#8A5A36]">
                  <span>{isSelected ? "● Open in Reader" : "Inspect Dossier"}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Dossier Full Reader */}
        <AnimatePresence mode="wait">
          {selectedFolder !== null && (
            <motion.div
              key={selectedFolder}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-6 rounded-xl bg-white border border-[#D5C6B0] shadow-sm relative overflow-hidden"
            >
              {/* Parchment Watermark Background */}
              <div className="absolute top-4 right-4 text-right pointer-events-none opacity-20">
                <span className="text-3xl font-serif font-black text-[#8A5A36] block tracking-tighter">
                  IIT DELHI
                </span>
                <span className="text-[9px] font-mono text-[#8A5A36] block">CSE RESEARCH ARCHIVE</span>
              </div>

              {/* Dossier Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EAE1D2] gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#8A5A36] bg-[#FAF3E8] px-2 py-0.5 rounded border border-[#E8DAC6]">
                      {archiveFolders[selectedFolder].stamp}
                    </span>
                    <span className="text-[10px] font-mono text-[#8C8476]">
                      REF: {archiveFolders[selectedFolder].code}
                    </span>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#2A2621] mt-1">
                    {archiveFolders[selectedFolder].title}
                  </h4>
                </div>

                <span className="text-xs font-mono text-[#8A5A36] bg-[#F7EFE4] px-3 py-1 rounded-full border border-[#E5D7C2] self-start sm:self-auto">
                  {archiveFolders[selectedFolder].category}
                </span>
              </div>

              {/* Dossier Body */}
              <div className="py-4 space-y-4">
                <p className="text-xs text-[#4A453C] leading-relaxed italic bg-[#FAF8F4] p-3 rounded-lg border border-[#EDE5D6]">
                  &ldquo;{archiveFolders[selectedFolder].summary}&rdquo;
                </p>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">
                    Detailed Notes & Empirical Findings
                  </span>
                  {archiveFolders[selectedFolder].contents.map((paragraph, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#4A453C] leading-relaxed">
                      <span className="text-[#8A5A36] font-mono text-[11px] mt-0.5 select-none">[{i + 1}]</span>
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>

                {/* Keywords */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {archiveFolders[selectedFolder].keywords.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 text-[10px] font-mono text-[#6E685C] bg-[#F4EDE0] rounded border border-[#E0D4C0]">
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
