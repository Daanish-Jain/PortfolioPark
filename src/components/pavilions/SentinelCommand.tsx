"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShieldAlert, MapPin, Globe, Sparkles, FileText, Send } from "lucide-react";

interface Incident {
  id: string;
  location: string;
  type: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
  summary: string;
  coordinates: { x: number; y: number };
}

const INCIDENTS: Incident[] = [
  {
    id: "INC-901",
    location: "Coastal Region - Bay Area",
    type: "Tropical Flood Surge",
    severity: "CRITICAL",
    summary: "High water surges exceeding 2.4 meters. RAG agents retrieved historical response manuals. Google Gemini dispatching rescue teams.",
    coordinates: { x: 30, y: 40 }
  },
  {
    id: "INC-902",
    location: "Mountain Forest - Sector 4",
    type: "Wildfire Outbreak",
    severity: "HIGH",
    summary: "Wind vectors speeding at 18 knots spreading fire towards northern ridge. Remote sensing telemetry tracking boundary limits.",
    coordinates: { x: 70, y: 35 }
  },
  {
    id: "INC-903",
    location: "Suburban Grid - Zone B",
    type: "Flash Flood Warning",
    severity: "MEDIUM",
    summary: "Drainage backups flooding major bypass lanes. local rescue agents deployed to redirect morning traffic vectors.",
    coordinates: { x: 50, y: 65 }
  }
];

interface SentinelCommandProps {
  onBack: () => void;
}

export default function SentinelCommand({ onBack }: SentinelCommandProps) {
  const [selectedIncident, setSelectedIncident] = useState<Incident>(INCIDENTS[0]);
  const [consoleLog, setConsoleLog] = useState<string[]>(["Sentinel Desk initialized.", "Connecting to Gemini multi-agent feeds..."]);

  const triggerDispatch = () => {
    setConsoleLog((prev) => [
      ...prev,
      `[DISPATCH] Sent Gemini response plans to ${selectedIncident.location}.`,
      `[RAG] Loaded rescue playbook ref: ${selectedIncident.id}.`
    ]);
  };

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
          RIDE VEHICLE // SENTINELDESK OPERATIONS ROOM
        </span>
      </div>

      {/* Main Bunker Command Display */}
      <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-5 gap-8 z-10 items-stretch">
        
        {/* World Map telemetry panel */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-border-stone shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="flex items-center justify-between border-b border-border-stone/40 pb-4">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-royal-blue animate-spin" style={{ animationDuration: "12s" }} />
              <span className="text-xs font-mono text-text-dark uppercase tracking-wider font-bold">CALAMITY LIVE TELEMETRY RADAR</span>
            </div>
            <span className="text-[10px] font-mono text-text-muted">Multi-Agent RAG Connected</span>
          </div>

          {/* Map display */}
          <div className="my-6 flex-1 bg-stone-cream rounded-xl relative overflow-hidden border border-border-stone flex items-center justify-center min-h-[250px]">
            <div className="absolute inset-0 bg-blueprint-grid" />
            
            {/* SVG continent mock boundaries */}
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M10,20 Q20,10 40,25 T70,15 T90,30 L95,80 Q70,90 50,75 T15,85 Z" fill="none" stroke="#2B2B2B" strokeWidth="1" />
            </svg>

            {/* Live Incident flashing pins */}
            {INCIDENTS.map((inc) => {
              const isSelected = selectedIncident.id === inc.id;
              return (
                <button
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className="absolute p-1 cursor-pointer group"
                  style={{ left: `${inc.coordinates.x}%`, top: `${inc.coordinates.y}%` }}
                >
                  <span className="relative flex h-3 w-3">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      inc.severity === "CRITICAL" ? "bg-red-500" : inc.severity === "HIGH" ? "bg-orange-400" : "bg-amber-400"
                    }`} />
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${
                      inc.severity === "CRITICAL" ? "bg-red-500" : inc.severity === "HIGH" ? "bg-orange-400" : "bg-amber-400"
                    }`} />
                  </span>
                  {/* Hover tooltip label */}
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-white border border-border-stone px-2 py-0.5 rounded text-[8px] font-mono text-text-dark transition-all select-none whitespace-nowrap shadow-xs">
                    {inc.id}
                  </span>
                </button>
              );
            })}

            {/* HUD reticle */}
            <div className="absolute top-4 right-4 text-[9px] font-mono text-text-muted bg-white/95 border border-border-stone p-2 rounded-lg select-none">
              SELECTED LOG: {selectedIncident.id}
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
            <span>ACTIVE INCIDENTS: {INCIDENTS.length}</span>
            <span>BUNKER FEED // SECURE LINK</span>
          </div>
        </div>

        {/* AI agent coordination log & details */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2 pb-4 border-b border-border-stone/40">
              <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">// BUNKER CONSOLE</span>
              <h3 className="text-2xl font-serif text-text-dark font-bold">SentinelDesk</h3>
              <p className="text-xs text-text-muted">Natural Calamity Coordination Hub</p>
            </div>

            {/* Selected Alert Details */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-text-muted bg-stone-cream border border-border-stone px-2 py-0.5 rounded uppercase">
                  {selectedIncident.type}
                </span>
                <span className={`text-[10px] font-mono font-bold ${
                  selectedIncident.severity === "CRITICAL" ? "text-red-500" : "text-amber-500"
                }`}>
                  [{selectedIncident.severity}]
                </span>
              </div>

              <p className="text-xs text-text-muted leading-relaxed">
                {selectedIncident.summary}
              </p>
            </div>

            {/* Console output display */}
            <div className="p-3 bg-stone-cream rounded-xl border border-border-stone h-32 overflow-y-auto font-mono text-[10px] text-text-muted space-y-1">
              {consoleLog.map((log, i) => (
                <div key={i}>{log}</div>
              ))}
            </div>
          </div>

          {/* CTA controls */}
          <div className="border-t border-border-stone/40 pt-4 flex items-center justify-between">
            <button
              onClick={triggerDispatch}
              className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-[11px] rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-royal-blue" /> Dispatch Response
            </button>
            <span className="text-[10px] font-mono text-text-muted">BUNKER LOGS</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        SentinelDesk Expedition // Disaster command simulation.
      </div>
    </div>
  );
}
