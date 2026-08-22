"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Volume2, VolumeX, Landmark } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

// Import Attractions
import EntranceGates from "@/components/pavilions/EntranceGates";
import CentralPlaza from "@/components/pavilions/CentralPlaza";
import VisitorCenter from "@/components/pavilions/VisitorCenter";
import TechPavilion from "@/components/pavilions/TechPavilion";
import ProjectExpedition from "@/components/pavilions/ProjectExpedition";
import ExperiencePavilion from "@/components/pavilions/ExperiencePavilion";
import PhotographyGardens from "@/components/pavilions/PhotographyGardens";
import ArtMuseum from "@/components/pavilions/ArtMuseum";
import CommunitySquare from "@/components/pavilions/CommunitySquare";
import HallOfFame from "@/components/pavilions/HallOfFame";
import GrandExitStation from "@/components/pavilions/GrandExitStation";

type Location = 
  | "gates" 
  | "plaza" 
  | "about" 
  | "tech" 
  | "projects" 
  | "experience" 
  | "photography" 
  | "art" 
  | "leadership" 
  | "achievements" 
  | "contact";

// Custom Web Audio API ambient synthesizer
class AmbientSynth {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private loopInterval: ReturnType<typeof setInterval> | null = null;
  private currentMode: Location = "gates";

  constructor() {}

  public start() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      this.masterVolume = this.ctx.createGain();
      this.masterVolume.gain.setValueAtTime(0.08, this.ctx.currentTime); // Soft volume
      this.masterVolume.connect(this.ctx.destination);
      this.runSoundscapeLoop();
    } catch (e) {
      console.error("Audio Context could not initialize", e);
    }
  }

  public stop() {
    if (this.loopInterval) clearInterval(this.loopInterval);
    this.oscillators.forEach(osc => {
      try { osc.stop(); } catch(e){}
    });
    this.oscillators = [];
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }

  public setMode(mode: Location) {
    this.currentMode = mode;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = "sine") {
    if (!this.ctx || !this.masterVolume) return;
    
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    gainNode.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.2, this.ctx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration - 0.1);
    
    osc.connect(gainNode);
    gainNode.connect(this.masterVolume);
    
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
    this.oscillators.push(osc);
    
    // Clean up oscillator array
    setTimeout(() => {
      this.oscillators = this.oscillators.filter(o => o !== osc);
    }, duration * 1000 + 100);
  }

  private runSoundscapeLoop() {
    let tick = 0;
    this.loopInterval = setInterval(() => {
      if (!this.ctx) return;
      
      // Dynamic notes based on location mode
      if (this.currentMode === "gates" || this.currentMode === "plaza") {
        // Slow orchestral chimes (Warm Major 7th arpeggio)
        const notes = [261.63, 329.63, 392.00, 493.88]; // C Maj7
        const note = notes[tick % notes.length];
        this.playTone(note, 4, "sine");
      } else if (this.currentMode === "tech") {
        // High-tech pulse (electric sine/triangle tone)
        const notes = [293.66, 349.23, 440.00, 523.25]; // Dm7
        const note = notes[tick % notes.length];
        this.playTone(note, 2, "triangle");
      } else if (this.currentMode === "photography") {
        // High flute-like chime representing nature
        const notes = [329.63, 392.00, 493.88, 587.33]; // Em7
        const note = notes[tick % notes.length];
        this.playTone(note, 3, "sine");
      } else if (this.currentMode === "art") {
        // Soft deep piano note
        const notes = [220.00, 261.63, 329.63, 392.00]; // Am7
        const note = notes[tick % notes.length];
        this.playTone(note, 5, "sine");
      } else {
        // General relaxing chords
        const notes = [261.63, 329.63, 392.00, 440.00]; // C6
        const note = notes[tick % notes.length];
        this.playTone(note, 4, "sine");
      }
      tick++;
    }, 2000);
  }
}

export default function Home() {
  const [activeLocation, setActiveLocation] = useState<Location>("gates");
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [targetLocation, setTargetLocation] = useState<Location | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  
  const synthRef = useRef<AmbientSynth | null>(null);

  // Initialize Audio Synth
  useEffect(() => {
    synthRef.current = new AmbientSynth();
    return () => {
      synthRef.current?.stop();
    };
  }, []);

  const toggleSound = () => {
    if (soundEnabled) {
      synthRef.current?.stop();
      setSoundEnabled(false);
    } else {
      synthRef.current?.start();
      synthRef.current?.setMode(activeLocation);
      setSoundEnabled(true);
    }
  };

  const handleNavigation = (to: Location) => {
    if (to === activeLocation) return;
    setTargetLocation(to);
    setIsTransitioning(true);
    synthRef.current?.setMode(to);

    // After transition overlay is fully visible, swap screen
    setTimeout(() => {
      setActiveLocation(to);
    }, 1200);

    // Fade out transition overlay
    setTimeout(() => {
      setIsTransitioning(false);
      setTargetLocation(null);
    }, 2400);
  };

  // Get human friendly travel method name
  const getTransitionMethod = (to: Location) => {
    switch (to) {
      case "about": return "Walking along the Garden Pathway...";
      case "tech": return "Boarding the Tech Monorail...";
      case "projects": return "Entering the Adventure Expedition Rail...";
      case "experience": return "Taking the Glass Elevator to the Experience Pavilion...";
      case "photography": return "Crossing the Wooden Bridge to the Gardens...";
      case "art": return "Walking through the Museum Marble Archways...";
      case "leadership": return "Strolling into the Community Square Village...";
      case "achievements": return "Entering the Corridor of Fame...";
      case "contact": return "Heading towards the Grand Exit Platform...";
      case "plaza": return "Returning to the Central Plaza Hub...";
      default: return "Traveling through the park...";
    }
  };

  return (
    <div className="relative min-h-screen bg-stone-cream text-text-dark font-sans selection:bg-royal-blue selection:text-white antialiased overflow-x-hidden">
      
      {/* Dynamic Sound status display on screen */}
      {activeLocation !== "gates" && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
          <button
            onClick={toggleSound}
            className="p-3 rounded-full bg-white border border-border-stone hover:border-royal-blue text-text-muted hover:text-royal-blue shadow-sm flex items-center justify-center cursor-pointer transition-all active:scale-95"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-royal-blue animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      )}

      {/* Persistent Park Map HUD Overlay */}
      {activeLocation !== "gates" && activeLocation !== "plaza" && (
        <div className="fixed bottom-4 left-4 z-40">
          <button
            onClick={() => handleNavigation("plaza")}
            className="px-4 py-2 bg-white border border-border-stone hover:border-royal-blue text-text-dark font-mono text-xs rounded-full shadow-sm flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Map className="w-3.5 h-3.5 text-royal-blue" /> PARK MAP
          </button>
        </div>
      )}

      {/* Main Attraction Screens State Machine */}
      <main className="w-full min-h-screen">
        <AnimatePresence mode="wait">
          {activeLocation === "gates" && (
            <motion.div
              key="gates"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <EntranceGates 
                onEnter={() => handleNavigation("plaza")} 
                soundEnabled={soundEnabled} 
                toggleSound={toggleSound} 
              />
            </motion.div>
          )}

          {activeLocation === "plaza" && (
            <motion.div
              key="plaza"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <CentralPlaza onNavigate={(loc) => handleNavigation(loc as Location)} />
            </motion.div>
          )}

          {activeLocation === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <VisitorCenter onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "tech" && (
            <motion.div
              key="tech"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <TechPavilion onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "projects" && (
            <motion.div
              key="projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ProjectExpedition onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "experience" && (
            <motion.div
              key="experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ExperiencePavilion onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "photography" && (
            <motion.div
              key="photography"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PhotographyGardens onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "art" && (
            <motion.div
              key="art"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ArtMuseum onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "leadership" && (
            <motion.div
              key="leadership"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <CommunitySquare onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "achievements" && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HallOfFame onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}

          {activeLocation === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <GrandExitStation onBack={() => handleNavigation("plaza")} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Grand Spatial Travel Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && targetLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-[#FAF8F4] z-50 flex flex-col items-center justify-center font-sans"
          >
            {/* Visual traveling effect */}
            <div className="relative w-48 h-1 overflow-hidden bg-border-stone rounded-full mb-6">
              <motion.div
                className="absolute top-0 left-0 h-full bg-royal-blue rounded-full"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ width: "60%" }}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center space-y-1.5"
            >
              <h3 className="font-serif text-lg text-text-dark font-semibold">
                {getTransitionMethod(targetLocation)}
              </h3>
              <p className="text-[10px] uppercase font-mono text-text-muted tracking-widest">
                Connecting Pathways &bull; Please Stand Clear
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
