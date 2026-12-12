"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Laptop, FileText, Lightbulb, ChevronRight, Cpu } from "lucide-react";

export default function ResearchDeskExhibit() {
  const [lampOn, setLampOn] = useState(true);
  const [activeItem, setActiveItem] = useState<"notebook" | "laptop" | "blueprints" | "notes" | null>("notebook");
  const [activeTab, setActiveTab] = useState<number>(0);

  const notebookPages = [
    {
      title: "Internship Overview & Mission",
      date: "May 2025 // Entry 01",
      institution: "Indian Institute of Technology, Delhi",
      department: "Dept. of Computer Science & Engineering",
      role: "IoT & Autonomous Systems Research Intern",
      content: [
        "Joined the research group at IIT Delhi focused on autonomous navigation algorithms, vehicle perception systems, and edge IoT computation.",
        "Primary objective: Investigate lightweight computer vision backbones capable of accurate road vector detection within constrained on-board compute budgets.",
        "Employed simulation-in-the-loop workflows using the CARLA simulator connected directly to ROS (Robot Operating System) autopilot nodes."
      ],
      tags: ["IIT Delhi", "Computer Vision", "Autonomous Systems", "Edge IoT"]
    },
    {
      title: "Core Problem Statement",
      date: "June 2025 // Entry 14",
      institution: "IIT Delhi Vision Lab",
      department: "CSE Autonomous Research Wing",
      role: "Perception & Trajectory Modeling",
      content: [
        "Modern deep vision architectures offer high accuracy but often impose prohibitive inference latencies (>50ms) on embedded edge compute units.",
        "Autonomous driving demands strict real-time deadlines: even a 20ms delay at 60 km/h represents a 33cm displacement of unchecked vehicle trajectory.",
        "Formulated pipeline benchmarks comparing convolutional nets against lightweight Vision Transformer backbones under varying environmental noise."
      ],
      tags: ["Latency Budgets", "Real-Time Constraints", "Trajectory Drift", "Edge AI"]
    },
    {
      title: "Key Contributions & Methodologies",
      date: "July 2025 // Entry 29",
      institution: "IIT Delhi Vision Lab",
      department: "Final Synthesis & Verification",
      role: "Empirical Analysis & ROS Integration",
      content: [
        "Constructed closed-loop benchmark scripts interfacing simulated sensor streams with predictive trajectory waypoints.",
        "Evaluated model robustness across challenging lighting scenarios: direct solar glare, heavy shadows, and rain-induced optical distortion.",
        "Documented trade-offs between backbone depth and inference frequency to establish clear latency-accuracy Pareto curves."
      ],
      tags: ["ROS Autopilot", "CARLA Simulation", "Pareto Analysis", "Empirical Findings"]
    }
  ];

  const terminalLogs = [
    { time: "10:14:02.104", type: "INFO", text: "[ros_core] Master node initialized on http://127.0.0.1:11311" },
    { time: "10:14:02.318", type: "INFO", text: "[carla_bridge] Connected to CARLA simulator: Town03_Urban" },
    { time: "10:14:02.502", type: "SYS",  text: "[sensor_manager] RGB Camera (1920x1080 @ 30FPS) linked to /carla/ego_vehicle/camera/rgb/front" },
    { time: "10:14:02.750", type: "INFO", text: "[model_loader] Loading Vision Transformer Backbone: vit_tiny_patch16_224" },
    { time: "10:14:03.112", type: "INFO", text: "[tensorrt_opt] Edge TensorRT engine compiled in FP16 precision" },
    { time: "10:14:03.488", type: "INFO", text: "[inference_node] Latency benchmark: 13.8ms per frame (72.4 FPS)" },
    { time: "10:14:03.901", type: "WARN", text: "[telemetry] Solar glare detected in upper quadrant — confidence: 0.94" },
    { time: "10:14:04.220", type: "INFO", text: "[autopilot_override] Waypoint trajectory confirmed within 0.02m deviation" }
  ];

  return (
    <div className="space-y-6">
      {/* Exhibit Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8D2C4]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#8A5A36] uppercase bg-[#EFE8DC] px-2.5 py-0.5 rounded border border-[#D8D2C4]">
              EXHIBIT I // ARTIFACT WORKSPACE
            </span>
            <span className="text-[10px] font-mono text-[#6E685C]">IIT Delhi · CSE Lab</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2A2621] mt-1">The Oak Research Desk</h3>
          <p className="text-xs text-[#6E685C] max-w-xl">
            A faithful recreation of the researcher&apos;s workspace at IIT Delhi. Inspect the physical artifacts, field notes, and telemetry computer to explore the foundation of the internship.
          </p>
        </div>

        {/* Lamp Switch */}
        <button
          onClick={() => setLampOn(!lampOn)}
          className={`px-3 py-1.5 rounded-full text-xs font-mono flex items-center gap-2 transition-all cursor-pointer border ${
            lampOn
              ? "bg-[#F7EFC8] text-[#8A6A1E] border-[#D4AF37] shadow-sm shadow-[#D4AF37]/30"
              : "bg-[#EAE4D8] text-[#7A7468] border-[#D0C8B8]"
          }`}
        >
          <Lightbulb className={`w-3.5 h-3.5 ${lampOn ? "text-[#C9981E] fill-[#C9981E]" : "text-[#999]"}`} />
          <span>{lampOn ? "Brass Lamp: Lit" : "Brass Lamp: Off"}</span>
        </button>
      </div>

      {/* Desk Physical View & Artifact Items */}
      <div
        className={`relative rounded-2xl border transition-all duration-700 p-6 md:p-8 overflow-hidden ${
          lampOn
            ? "bg-gradient-to-b from-[#FAF4E8] via-[#F2EAE0] to-[#EAE0D2] border-[#C9B89E] shadow-lg shadow-[#D4AF37]/10"
            : "bg-[#EAE5DC] border-[#D5CEC2]"
        }`}
      >
        {/* Warm Lamp Light Cone Effect */}
        {lampOn && (
          <div
            className="absolute -top-12 left-1/4 w-96 h-96 rounded-full pointer-events-none opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(254, 235, 160, 0.6) 0%, rgba(244, 220, 130, 0.15) 50%, transparent 80%)" }}
          />
        )}

        {/* Wood Grain Ambient Accents */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#8A5A36_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        {/* The Desk Surface Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Item 1: Research Notebook */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => setActiveItem("notebook")}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeItem === "notebook"
                ? "bg-[#FFFDF9] border-[#8A5A36] shadow-md ring-2 ring-[#C9A84C]/40"
                : "bg-[#FBF8F2] border-[#DDD5C7] hover:border-[#8A5A36]/60 hover:bg-white"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="w-9 h-9 rounded-lg bg-[#EFE5D4] border border-[#D5C6B0] flex items-center justify-center text-[#8A5A36]">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono uppercase text-[#8A5A36] bg-[#F4EDE0] px-1.5 py-0.5 rounded border border-[#E0D4C0]">
                Interactive
              </span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">Leather Journal</span>
              <h4 className="text-sm font-serif font-bold text-[#2A2621]">Research Notebook</h4>
              <p className="text-[11px] text-[#6E685C] mt-1 line-clamp-2">
                Handwritten notes, internship objectives, and empirical milestones recorded at IIT Delhi.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#EDE5D6] flex items-center justify-between text-[10px] font-mono text-[#8A5A36]">
              <span>Read Journal</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>

          {/* Item 2: Workstation Laptop */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => setActiveItem("laptop")}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeItem === "laptop"
                ? "bg-[#FFFDF9] border-[#3B6FD8] shadow-md ring-2 ring-[#3B6FD8]/40"
                : "bg-[#FBF8F2] border-[#DDD5C7] hover:border-[#3B6FD8]/60 hover:bg-white"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="w-9 h-9 rounded-lg bg-[#E3EDFD] border border-[#BFD4FA] flex items-center justify-center text-[#3B6FD8]">
                <Laptop className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono uppercase text-[#3B6FD8] bg-[#EEF4FF] px-1.5 py-0.5 rounded border border-[#D0E0FC]">
                Live Terminal
              </span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">Lab Workstation</span>
              <h4 className="text-sm font-serif font-bold text-[#2A2621]">ROS & CARLA Logs</h4>
              <p className="text-[11px] text-[#6E685C] mt-1 line-clamp-2">
                Live simulated terminal telemetry, frame timestamps, and node execution output.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#EDE5D6] flex items-center justify-between text-[10px] font-mono text-[#3B6FD8]">
              <span>Open Terminal</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>

          {/* Item 3: System Blueprints */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => setActiveItem("blueprints")}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeItem === "blueprints"
                ? "bg-[#FFFDF9] border-[#3E5B45] shadow-md ring-2 ring-[#3E5B45]/40"
                : "bg-[#FBF8F2] border-[#DDD5C7] hover:border-[#3E5B45]/60 hover:bg-white"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="w-9 h-9 rounded-lg bg-[#E7EFE9] border border-[#C5DBC9] flex items-center justify-center text-[#3E5B45]">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono uppercase text-[#3E5B45] bg-[#EFF6F1] px-1.5 py-0.5 rounded border border-[#D0E5D5]">
                Schematic
              </span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">Drafting Paper</span>
              <h4 className="text-sm font-serif font-bold text-[#2A2621]">System Architecture</h4>
              <p className="text-[11px] text-[#6E685C] mt-1 line-clamp-2">
                Blueprints connecting sensor feeds to model inferencing and autopilot vehicle overrides.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#EDE5D6] flex items-center justify-between text-[10px] font-mono text-[#3E5B45]">
              <span>View Schematic</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>

          {/* Item 4: Research Notes & Setup */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => setActiveItem("notes")}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeItem === "notes"
                ? "bg-[#FFFDF9] border-[#A87232] shadow-md ring-2 ring-[#A87232]/40"
                : "bg-[#FBF8F2] border-[#DDD5C7] hover:border-[#A87232]/60 hover:bg-white"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="w-9 h-9 rounded-lg bg-[#FAF0E4] border border-[#E8D4BE] flex items-center justify-center text-[#A87232]">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono uppercase text-[#A87232] bg-[#FCF5EC] px-1.5 py-0.5 rounded border border-[#EEDAC6]">
                Hardware
              </span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] font-mono text-[#8C8476] uppercase tracking-wider block">Test Bench</span>
              <h4 className="text-sm font-serif font-bold text-[#2A2621]">Edge Compute Setup</h4>
              <p className="text-[11px] text-[#6E685C] mt-1 line-clamp-2">
                Hardware profiles, on-board camera specifications, and virtual test loop parameters.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#EDE5D6] flex items-center justify-between text-[10px] font-mono text-[#A87232]">
              <span>View Hardware</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>

        </div>

        {/* Interactive Reader Stage */}
        <AnimatePresence mode="wait">
          {activeItem === "notebook" && (
            <motion.div
              key="notebook"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-6 rounded-xl bg-[#FFFDF9] border border-[#D5C6B0] shadow-sm relative"
            >
              {/* Notebook Spine / Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EAE1D2] gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8A5A36]" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A5A36]">
                      IIT DELHI RESEARCH NOTEBOOK // LOG #{activeTab + 1}
                    </span>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#2A2621] mt-0.5">
                    {notebookPages[activeTab].title}
                  </h4>
                </div>

                {/* Page Selectors */}
                <div className="flex items-center gap-1.5">
                  {notebookPages.map((page, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      className={`px-2.5 py-1 text-[10px] font-mono rounded transition-all cursor-pointer ${
                        activeTab === idx
                          ? "bg-[#8A5A36] text-white font-bold shadow-sm"
                          : "bg-[#EFE8DC] text-[#6E685C] hover:bg-[#E2D8C8]"
                      }`}
                    >
                      Entry 0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Page Content */}
              <div className="py-4 space-y-3">
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-[#6E685C] bg-[#FAF6EE] p-3 rounded-lg border border-[#EDE3D2]">
                  <div><strong className="text-[#2A2621]">Institution:</strong> {notebookPages[activeTab].institution}</div>
                  <div><strong className="text-[#2A2621]">Department:</strong> {notebookPages[activeTab].department}</div>
                  <div><strong className="text-[#2A2621]">Role:</strong> {notebookPages[activeTab].role}</div>
                  <div><strong className="text-[#2A2621]">Timestamp:</strong> {notebookPages[activeTab].date}</div>
                </div>

                <div className="space-y-2 pt-2">
                  {notebookPages[activeTab].content.map((paragraph, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#4A453C] leading-relaxed">
                      <span className="text-[#8A5A36] font-mono text-[11px] mt-0.5 select-none">§{i+1}</span>
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3">
                  {notebookPages[activeTab].tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 text-[10px] font-mono text-[#8A5A36] bg-[#F7EFE4] rounded border border-[#E5D7C2]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeItem === "laptop" && (
            <motion.div
              key="laptop"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-5 rounded-xl bg-[#1E232A] text-slate-200 border border-[#3A4350] shadow-inner font-mono text-xs"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-700 mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono ml-2">iitd-autonav@lab-node-04: ~/catkin_ws</span>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                  ● ROS 2 / CARLA Bridge Active
                </span>
              </div>

              <div className="space-y-1.5 overflow-x-auto py-1 max-h-56">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[11px] leading-tight">
                    <span className="text-slate-500 select-none">[{log.time}]</span>
                    <span
                      className={`px-1 rounded text-[9px] font-bold ${
                        log.type === "INFO"
                          ? "text-sky-300 bg-sky-950/80"
                          : log.type === "WARN"
                          ? "text-amber-300 bg-amber-950/80"
                          : "text-emerald-300 bg-emerald-950/80"
                      }`}
                    >
                      {log.type}
                    </span>
                    <span className="text-slate-200">{log.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeItem === "blueprints" && (
            <motion.div
              key="blueprints"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-6 rounded-xl bg-[#F4F9F5] border border-[#C2DEC8] text-[#2D4A35]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#C2DEC8]">
                <h4 className="text-sm font-serif font-bold text-[#1E3E27] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3E5B45]" />
                  IIT Delhi Autonomous Flight & Ground Perception Pipeline
                </h4>
                <span className="text-[10px] font-mono text-[#3E5B45] bg-[#E2F0E5] px-2 py-0.5 rounded border border-[#BADABA]">
                  Schematic Rev 3.2
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 my-4">
                {[
                  { step: "01", name: "Sensor Ingestion", desc: "CARLA virtual camera & LiDAR streaming raw frames to ROS memory." },
                  { step: "02", name: "Backbone Inference", desc: "Vision Transformer / CNN extracting road boundary vector logits." },
                  { step: "03", name: "Trajectory Planner", desc: "Polynomial spline curve fitting to compute safe lane center line." },
                  { step: "04", name: "Vehicle Controller", desc: "PID steering angle calculation dispatched to autopilot overrides." }
                ].map((s, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-lg border border-[#D0E5D4] space-y-1">
                    <span className="text-[10px] font-mono text-[#3E5B45] font-bold">STEP {s.step}</span>
                    <div className="text-xs font-bold text-[#1E3E27]">{s.name}</div>
                    <p className="text-[10px] text-[#4E6B56] leading-snug">{s.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeItem === "notes" && (
            <motion.div
              key="notes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-6 rounded-xl bg-[#FCF8F2] border border-[#E8D8C2] text-[#3D3020]"
            >
              <h4 className="text-sm font-serif font-bold text-[#3D3020] mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#A87232]" />
                Laboratory Test Bench Specifications
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-white rounded-lg border border-[#EADAC6]">
                  <span className="text-[10px] font-mono text-[#A87232] uppercase block">Simulation Core</span>
                  <strong className="text-[#2A2621]">CARLA Simulator 0.9.14</strong>
                  <p className="text-[10px] text-[#6E685C] mt-1">Multi-weather towns with synthetic lighting, rain reflections, and actor density variations.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#EADAC6]">
                  <span className="text-[10px] font-mono text-[#A87232] uppercase block">Framework</span>
                  <strong className="text-[#2A2621]">PyTorch & TensorRT</strong>
                  <p className="text-[10px] text-[#6E685C] mt-1">Model conversion to FP16 TensorRT engines for sub-15ms edge inference execution.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#EADAC6]">
                  <span className="text-[10px] font-mono text-[#A87232] uppercase block">Autopilot Bridge</span>
                  <strong className="text-[#2A2621]">ROS 2 Autopilot Nodes</strong>
                  <p className="text-[10px] text-[#6E685C] mt-1">Custom publish-subscribe topics connecting perception pipelines to steering PID controllers.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
