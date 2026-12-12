"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Shield, Cpu, Activity, Play, Pause, RefreshCw, Sun, Sunset, CloudRain, Layers, Radio, Compass } from "lucide-react";

type ViewMode = "hud" | "segmentation" | "bev" | "lidar";
type Scenario = "sunny" | "sunset" | "rain";

export default function AutonomousDrivingExhibit() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("hud");
  const [scenario, setScenario] = useState<Scenario>("sunny");
  const [activeInfoTab, setActiveInfoTab] = useState<"overview" | "carla" | "ros">("overview");

  // Simulation state
  const simState = useRef({
    time: 0,
    egoSpeed: 52, // km/h
    steeringAngle: -0.4, // deg
    laneOffset: 0.02, // meters
    latency: 13.8, // ms
    vehicles: [
      { id: 1, x: -0.3, z: 28, speed: 46, type: "Sedan", color: "#3B6FD8" },
      { id: 2, x: 0.6, z: 42, speed: 58, type: "SUV", color: "#C9A84C" },
      { id: 3, x: -0.2, z: 65, speed: 50, type: "Compact", color: "#3E5B45" }
    ]
  });

  const [liveTelemetry, setLiveTelemetry] = useState({
    speed: "52.4 km/h",
    steer: "-0.42°",
    deviation: "±0.02m",
    latency: "13.8ms",
    confidence: "98.2%",
    fps: "72.4"
  });

  // Canvas render loop
  useEffect(() => {
    let animationFrameId: number;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      if (isPlaying) {
        simState.current.time += 0.03;
      }
      const t = simState.current.time;

      // Update telemetry state smoothly
      const wobble = Math.sin(t * 1.5) * 0.6;
      const steerVal = (-0.4 + Math.sin(t * 0.8) * 1.2).toFixed(2);
      const confBase = scenario === "sunny" ? 98.4 : scenario === "sunset" ? 94.8 : 91.2;
      const confVal = (confBase + Math.sin(t * 2) * 1.5).toFixed(1);

      if (Math.floor(t * 10) % 6 === 0) {
        setLiveTelemetry({
          speed: (52 + Math.sin(t * 0.5) * 2.5).toFixed(1) + " km/h",
          steer: steerVal + "°",
          deviation: "±" + (0.02 + Math.abs(wobble) * 0.02).toFixed(2) + "m",
          latency: (13.5 + Math.abs(Math.sin(t * 3)) * 0.8).toFixed(1) + "ms",
          confidence: confVal + "%",
          fps: (72 + Math.cos(t) * 1.5).toFixed(1)
        });
      }

      ctx.clearRect(0, 0, width, height);

      // ─── 1. BACKGROUND / SKY & HORIZON ───
      const horizonY = height * 0.44;

      if (viewMode === "segmentation") {
        // Sky Class (Cyan-Slate)
        ctx.fillStyle = "#385675";
        ctx.fillRect(0, 0, width, horizonY);
        // Ground / Road Class (Slate Purple)
        ctx.fillStyle = "#5E4A7D";
        ctx.fillRect(0, horizonY, width, height - horizonY);
      } else if (viewMode === "lidar") {
        ctx.fillStyle = "#0B0F14";
        ctx.fillRect(0, 0, width, height);
      } else if (viewMode === "bev") {
        ctx.fillStyle = "#141A22";
        ctx.fillRect(0, 0, width, height);
      } else {
        // Normal HUD mode
        let skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
        if (scenario === "sunny") {
          skyGrad.addColorStop(0, "#8FB5E8");
          skyGrad.addColorStop(1, "#E6EFFB");
        } else if (scenario === "sunset") {
          skyGrad.addColorStop(0, "#F28E58");
          skyGrad.addColorStop(0.5, "#ECC48E");
          skyGrad.addColorStop(1, "#F7EDD6");
        } else {
          skyGrad.addColorStop(0, "#4C5B6B");
          skyGrad.addColorStop(1, "#7D8C9C");
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, horizonY);

        // Ground landscape
        let groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
        groundGrad.addColorStop(0, scenario === "sunset" ? "#8A7E68" : "#6E7A68");
        groundGrad.addColorStop(1, "#444941");
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, horizonY, width, height - horizonY);
      }

      // ─── 2. PERSPECTIVE ROAD (HUD / SEGMENTATION / LIDAR) ───
      if (viewMode !== "bev") {
        const vpX = width * 0.5 + Math.sin(t * 0.8) * 18;
        const vpY = horizonY;

        // Road polygon
        ctx.beginPath();
        ctx.moveTo(vpX - 45, vpY);
        ctx.lineTo(vpX + 45, vpY);
        ctx.lineTo(width * 0.95, height);
        ctx.lineTo(width * 0.05, height);
        ctx.closePath();

        if (viewMode === "segmentation") {
          ctx.fillStyle = "#8040BF"; // Road semantic class
        } else if (viewMode === "lidar") {
          ctx.fillStyle = "#121924";
        } else {
          ctx.fillStyle = scenario === "rain" ? "#2B2F38" : "#383C44";
        }
        ctx.fill();

        // Lane markings
        const laneCount = 3;
        const numDashes = 10;
        const dashOffset = (t * 8) % 1;

        ctx.lineWidth = viewMode === "lidar" ? 1 : 2.5;

        // Left Boundary & Right Boundary
        for (let side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(vpX + side * 42, vpY);
          ctx.lineTo(width * 0.5 + side * (width * 0.43), height);
          ctx.strokeStyle = viewMode === "segmentation" ? "#FFCC00" : viewMode === "lidar" ? "#00FFAA" : "#FAF8F4";
          ctx.setLineDash([]);
          ctx.stroke();
        }

        // Center dashed lanes
        for (let lane = 1; lane < laneCount; lane++) {
          const ratio = (lane / laneCount) * 2 - 1; // -0.33, +0.33
          for (let d = 0; d < numDashes; d++) {
            const p1 = (d + dashOffset) / numDashes;
            const p2 = (d + 0.5 + dashOffset) / numDashes;
            if (p1 > 1) continue;

            const y1 = vpY + (height - vpY) * Math.pow(p1, 2);
            const y2 = vpY + (height - vpY) * Math.pow(Math.min(1, p2), 2);

            const spread1 = (width * 0.43) * Math.pow(p1, 2);
            const spread2 = (width * 0.43) * Math.pow(Math.min(1, p2), 2);

            const x1 = vpX + ratio * spread1;
            const x2 = vpX + ratio * spread2;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = viewMode === "segmentation" ? "#FFFFFF" : viewMode === "lidar" ? "#00E5FF" : "rgba(255,255,255,0.7)";
            ctx.lineWidth = Math.max(1, p1 * 4);
            ctx.stroke();
          }
        }

        // ─── 3. AUTONOMOUS WAYPOINT TRAJECTORY SPLINE (HUD & LIDAR) ───
        if (viewMode === "hud" || viewMode === "lidar") {
          ctx.beginPath();
          ctx.moveTo(width * 0.5, height);
          const cp1x = width * 0.5 + Math.sin(t * 0.8) * 25;
          const cp1y = height * 0.72;
          const cp2x = vpX;
          const cp2y = vpY + 20;
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, vpX, vpY);

          ctx.strokeStyle = viewMode === "lidar" ? "#00FF66" : "#4F7DF3";
          ctx.lineWidth = 4;
          ctx.setLineDash([8, 6]);
          ctx.stroke();
          ctx.setLineDash([]);

          // Waypoint target rings
          [0.3, 0.6, 0.85].forEach((dist, idx) => {
            const wy = height - (height - vpY) * dist;
            const wx = width * 0.5 + Math.sin(t * 0.8) * 35 * dist;
            ctx.beginPath();
            ctx.arc(wx, wy, 4 + dist * 5, 0, Math.PI * 2);
            ctx.strokeStyle = "#4F7DF3";
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.fillStyle = "rgba(79, 125, 243, 0.25)";
            ctx.fill();
          });
        }

        // ─── 4. DYNAMIC VEHICLES & BOUNDING BOX OVERLAYS ───
        simState.current.vehicles.forEach((veh, idx) => {
          let zDist = (veh.z - ((t * (simState.current.egoSpeed - veh.speed) * 0.5) % 80) + 80) % 80;
          if (zDist < 8) zDist += 70;

          const p = 1 - (zDist / 80); // 0 (far) to 1 (near)
          if (p < 0.05 || p > 0.95) return;

          const yPos = vpY + (height - vpY) * Math.pow(p, 1.8);
          const spread = (width * 0.4) * Math.pow(p, 1.8);
          const xPos = vpX + veh.x * spread;

          const carW = 65 * p + 15;
          const carH = 38 * p + 10;

          if (viewMode === "segmentation") {
            ctx.fillStyle = "#00CC66"; // Vehicle Semantic Class (Green)
            ctx.fillRect(xPos - carW / 2, yPos - carH, carW, carH);
          } else if (viewMode === "lidar") {
            // LiDAR dot cluster
            ctx.fillStyle = "#FFDD00";
            for (let i = 0; i < 18; i++) {
              const dx = (Math.random() - 0.5) * carW;
              const dy = (Math.random() - 0.5) * carH;
              ctx.beginPath();
              ctx.arc(xPos + dx, yPos - carH / 2 + dy, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            // Realistic stylized car
            ctx.fillStyle = veh.color;
            ctx.beginPath();
            if (typeof ctx.roundRect === "function") {
              ctx.roundRect(xPos - carW / 2, yPos - carH, carW, carH, 4 * p);
            } else {
              ctx.rect(xPos - carW / 2, yPos - carH, carW, carH);
            }
            ctx.fill();

            // Wheels & windshield
            ctx.fillStyle = "#1A1A1A";
            ctx.fillRect(xPos - carW * 0.45, yPos - carH * 0.35, carW * 0.9, carH * 0.3);

            // Computer Vision Bounding Box Overlay
            ctx.strokeStyle = "#4F7DF3";
            ctx.lineWidth = 1.5;
            ctx.strokeRect(xPos - carW / 2 - 4, yPos - carH - 4, carW + 8, carH + 8);

            // Target Tag & Distance
            ctx.fillStyle = "rgba(79, 125, 243, 0.9)";
            ctx.fillRect(xPos - carW / 2 - 4, yPos - carH - 18, carW + 8, 14);
            ctx.fillStyle = "#FFFFFF";
            ctx.font = "bold 9px monospace";
            ctx.fillText(`${veh.type} ${zDist.toFixed(1)}m`, xPos - carW / 2, yPos - carH - 8);
          }
        });

      } else {
        // ─── BEV (BIRD'S-EYE VIEW) MODE ───
        const centerX = width * 0.5;
        const centerY = height * 0.7;

        // Grid lines
        ctx.strokeStyle = "rgba(79, 125, 243, 0.15)";
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Concentric distance radars
        [60, 120, 180, 240].forEach((r) => {
          ctx.beginPath();
          ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(79, 125, 243, 0.25)";
          ctx.stroke();
          ctx.fillStyle = "rgba(79, 125, 243, 0.6)";
          ctx.font = "9px monospace";
          ctx.fillText(`${(r / 4).toFixed(0)}m`, centerX + r + 4, centerY);
        });

        // BEV Road Corridor
        ctx.fillStyle = "#1E2633";
        ctx.fillRect(centerX - 90, 0, 180, height);

        // Lane markings
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
        ctx.setLineDash([12, 12]);
        [-30, 30].forEach((lx) => {
          ctx.beginPath();
          ctx.moveTo(centerX + lx, 0);
          ctx.lineTo(centerX + lx, height);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Ego vehicle
        ctx.fillStyle = "#4F7DF3";
        ctx.fillRect(centerX - 12, centerY - 22, 24, 44);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(centerX - 12, centerY - 22, 24, 44);

        // Trajectory spline ahead
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - 22);
        ctx.bezierCurveTo(centerX + Math.sin(t) * 15, centerY - 100, centerX, centerY - 180, centerX, 20);
        ctx.strokeStyle = "#00FF88";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Other vehicles in BEV
        simState.current.vehicles.forEach((veh) => {
          const vy = centerY - veh.z * 4.5;
          const vx = centerX + veh.x * 60;
          ctx.fillStyle = veh.color;
          ctx.fillRect(vx - 10, vy - 18, 20, 36);
          ctx.strokeStyle = "#FFDD00";
          ctx.strokeRect(vx - 12, vy - 20, 24, 40);
        });
      }

      // Rain environmental effect
      if (scenario === "rain") {
        ctx.strokeStyle = "rgba(200, 220, 255, 0.35)";
        ctx.lineWidth = 1;
        for (let i = 0; i < 40; i++) {
          const rx = (Math.sin(i * 99 + t * 5) * 0.5 + 0.5) * width;
          const ry = ((i * 19 + t * 400) % height);
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 3, ry + 16);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, viewMode, scenario]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D8D2C4]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#3B6FD8] uppercase bg-[#E8EFFB] px-2.5 py-0.5 rounded border border-[#C5D8F6]">
              EXHIBIT II // AUTONOMOUS DRIVING SIMULATOR
            </span>
            <span className="text-[10px] font-mono text-[#6E685C]">CARLA & ROS 2 Integration</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2A2621] mt-1">Autonomous Driving Laboratory</h3>
          <p className="text-xs text-[#6E685C] max-w-xl">
            A high-tech research installation embedded inside the academic stone walls. Interactive road simulation modeling perception, semantic classification, and ROS trajectory steering.
          </p>
        </div>

        {/* Play/Pause & Reset Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white border border-[#D5CEC2] hover:border-[#3B6FD8] text-[#2A2621] flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#3B6FD8]" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
            <span>{isPlaying ? "Pause Sim" : "Resume"}</span>
          </button>
        </div>
      </div>

      {/* Embedded Simulation Console */}
      <div className="rounded-2xl border border-[#C8C2B6] bg-[#161B22] p-4 md:p-6 shadow-xl relative overflow-hidden">
        
        {/* Top Control Bar for Simulator */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-700/80 mb-4">
          
          {/* View Modes */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-700">
            {[
              { id: "hud", label: "Autonomous HUD", icon: Eye },
              { id: "segmentation", label: "Semantic Map", icon: Layers },
              { id: "bev", label: "Bird's-Eye (BEV)", icon: Compass },
              { id: "lidar", label: "LiDAR Cloud", icon: Radio }
            ].map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => setViewMode(mode.id as ViewMode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === mode.id
                      ? "bg-[#3B6FD8] text-white font-bold shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Scenario Conditions */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase mr-1 hidden md:inline">Lighting:</span>
            {[
              { id: "sunny", label: "Clear Day", icon: Sun },
              { id: "sunset", label: "Solar Glare", icon: Sunset },
              { id: "rain", label: "Adverse Rain", icon: CloudRain }
            ].map((scen) => {
              const Icon = scen.icon;
              return (
                <button
                  key={scen.id}
                  onClick={() => setScenario(scen.id as Scenario)}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded-md flex items-center gap-1 transition-all cursor-pointer ${
                    scenario === scen.id
                      ? "bg-slate-700 text-amber-300 border border-amber-500/50"
                      : "bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700"
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{scen.label}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Live Canvas Area */}
        <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 aspect-[16/9] max-h-[420px]">
          <canvas
            ref={canvasRef}
            width={840}
            height={460}
            className="w-full h-full object-cover"
          />

          {/* Overlay Telemetry HUD (Bottom Left & Right) */}
          <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-lg border border-slate-700 text-xs font-mono text-slate-200 flex flex-wrap items-center gap-4">
            <div>
              <span className="text-[9px] text-slate-400 block uppercase">Speed</span>
              <strong className="text-emerald-400">{liveTelemetry.speed}</strong>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 block uppercase">Steering PID</span>
              <strong className="text-sky-300">{liveTelemetry.steer}</strong>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 block uppercase">Drift</span>
              <strong className="text-amber-300">{liveTelemetry.deviation}</strong>
            </div>
          </div>

          <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-lg border border-slate-700 text-xs font-mono text-slate-200 flex items-center gap-4">
            <div>
              <span className="text-[9px] text-slate-400 block uppercase">Edge Latency</span>
              <strong className="text-emerald-400">{liveTelemetry.latency}</strong>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 block uppercase">Model Confidence</span>
              <strong className="text-amber-300">{liveTelemetry.confidence}</strong>
            </div>
            <div className="hidden sm:block">
              <span className="text-[9px] text-slate-400 block uppercase">Frame Rate</span>
              <strong className="text-sky-300">{liveTelemetry.fps} FPS</strong>
            </div>
          </div>
        </div>

        {/* Interactive Exhibit Explanation Tabs */}
        <div className="mt-4 pt-4 border-t border-slate-700/80">
          <div className="flex items-center gap-2 mb-3">
            {[
              { id: "overview", label: "Research Overview" },
              { id: "carla", label: "CARLA Simulation" },
              { id: "ros", label: "ROS 2 Autopilot Control" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveInfoTab(tab.id as any)}
                className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                  activeInfoTab === tab.id
                    ? "bg-slate-700 text-white font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            {activeInfoTab === "overview" && (
              <p>
                During the internship at IIT Delhi, I focused on evaluating real-time road vector estimation models inside virtual urban environments. The objective was to maintain steady trajectory waypoints within ±0.05 meters variance while preserving low edge inference latency.
              </p>
            )}
            {activeInfoTab === "carla" && (
              <p>
                The open-source CARLA simulator served as the closed-loop testbed, providing multi-spectral camera and LiDAR sensor feeds under controlled synthetic weather scenarios (sunny, dusk glare, rain reflections) to test failure modes and model edge cases.
              </p>
            )}
            {activeInfoTab === "ros" && (
              <p>
                Predicted lane vectors and dynamic obstacles were formatted as standard ROS 2 messages, dispatching waypoint corrections to low-level PID steering and acceleration nodes without human intervention.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
