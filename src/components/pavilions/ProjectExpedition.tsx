"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, ArrowLeft, ShieldAlert, Cpu, Network, ArrowRight } from "lucide-react";
import TerraVisionRover from "./TerraVisionRover";
import SentinelCommand from "./SentinelCommand";
import VendorBridgeDistrict from "./VendorBridgeDistrict";

interface ProjectExpeditionProps {
  onBack: () => void;
}

export default function ProjectExpedition({ onBack }: ProjectExpeditionProps) {
  const [activeRide, setActiveRide] = useState<null | "terravision" | "sentineldesk" | "vendorbridge">(null);

  if (activeRide === "terravision") {
    return <TerraVisionRover onBack={() => setActiveRide(null)} />;
  }
  if (activeRide === "sentineldesk") {
    return <SentinelCommand onBack={() => setActiveRide(null)} />;
  }
  if (activeRide === "vendorbridge") {
    return <VendorBridgeDistrict onBack={() => setActiveRide(null)} />;
  }

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-stone-cream font-sans bg-blueprint-grid flex flex-col justify-between">
      {/* Top HUD Navigation */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // PROJECT EXPEDITION STATION
        </span>
      </div>

      {/* Expedition Station Boarding Area */}
      <div className="max-w-6xl w-full mx-auto my-12 space-y-10 z-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">// BOARDING STATION</span>
          <h2 className="text-3xl md:text-5xl font-serif text-text-dark">Select Your Expedition</h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Welcome to the Adventure Expedition Station. We host three interactive software rides representing production software deployments. Select a ride vehicle below.
          </p>
        </div>

        {/* Boarding Passes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
          {/* TerraVision Card */}
          <motion.div
            onClick={() => setActiveRide("terravision")}
            className="p-6 rounded-2xl bg-white border border-border-stone hover:border-royal-blue shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between h-[360px] group transition-all"
            whileHover={{ y: -6 }}
          >
            <div className="space-y-4">
              <div className="p-3 bg-royal-blue/5 text-royal-blue rounded-xl w-fit">
                <Cpu className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-mono text-text-muted tracking-widest">DRONE AUTOMATION RIDE</span>
                <h3 className="text-2xl font-serif font-bold text-text-dark group-hover:text-royal-blue transition-colors">TerraVision</h3>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Board a simulated autonomous drone and inspect dynamic segmentation overlays, real-time path vectors, and model pipelines.
              </p>
            </div>
            
            <div className="flex items-center justify-between border-t border-border-stone/40 pt-4 text-xs font-mono text-royal-blue group-hover:translate-x-1 transition-transform">
              <span>Board Rover Cart</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* SentinelDesk Card */}
          <motion.div
            onClick={() => setActiveRide("sentineldesk")}
            className="p-6 rounded-2xl bg-white border border-border-stone hover:border-soft-emerald shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between h-[360px] group transition-all"
            whileHover={{ y: -6 }}
          >
            <div className="space-y-4">
              <div className="p-3 bg-soft-emerald/5 text-soft-emerald rounded-xl w-fit">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-mono text-text-muted tracking-widest">CALAMITY COMMAND RIDE</span>
                <h3 className="text-2xl font-serif font-bold text-text-dark group-hover:text-soft-emerald transition-colors">SentinelDesk</h3>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Step into a high-security emergency dispatch bunker tracking live disaster alerts, multi-agent summaries, and Google Gemini response plans.
              </p>
            </div>
            
            <div className="flex items-center justify-between border-t border-border-stone/40 pt-4 text-xs font-mono text-soft-emerald group-hover:translate-x-1 transition-transform">
              <span>Enter Command Bunker</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* VendorBridge Card */}
          <motion.div
            onClick={() => setActiveRide("vendorbridge")}
            className="p-6 rounded-2xl bg-white border border-border-stone hover:border-warm-gold shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between h-[360px] group transition-all"
            whileHover={{ y: -6 }}
          >
            <div className="space-y-4">
              <div className="p-3 bg-warm-gold/5 text-warm-gold rounded-xl w-fit">
                <Network className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-mono text-text-muted tracking-widest">INNOVATION DISTRICT DISTRICT</span>
                <h3 className="text-2xl font-serif font-bold text-text-dark group-hover:text-warm-gold transition-colors">VendorBridge</h3>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Explore an enterprise supply-chain district. Run PO transactions, perform vendor reviews, and check metrics dashboards.
              </p>
            </div>
            
            <div className="flex items-center justify-between border-t border-border-stone/40 pt-4 text-xs font-mono text-warm-gold group-hover:translate-x-1 transition-transform">
              <span>Enter Trade Office</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Expedition Station // Select a boarding ticket to launch.
      </div>
    </div>
  );
}
