"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import MonorailHub (replaces EntranceGates + CentralPlaza)
import MonorailHub from "@/components/MonorailHub";

// Import Pavilion Attractions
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
  | "hub"
  | "about"
  | "tech"
  | "projects"
  | "experience"
  | "photography"
  | "art"
  | "leadership"
  | "achievements"
  | "contact";

// ══════════════════════════════════════════════════════════════════════════════
// ─── AUDIO VOLUME CONFIGURATION (Line 36) ────────────────────────────────────
// Change AUDIO_VOLUME between 0.0 (silent) and 1.0 (maximum)
// ══════════════════════════════════════════════════════════════════════════════
const AUDIO_VOLUME = 0.0; // <-- ADJUST MASTER VOLUME HERE (0.0 to 1.0)

class AmbientSynth {
  private ctx: AudioContext | null = null;
  private masterVolume: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private loopInterval: ReturnType<typeof setInterval> | null = null;
  private currentMode: Location = "hub";

  public start() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      this.masterVolume = this.ctx.createGain();

      // Set Master Volume from config constant
      this.masterVolume.gain.setValueAtTime(AUDIO_VOLUME, this.ctx.currentTime);
      this.masterVolume.connect(this.ctx.destination);
      this.runLoop();
    } catch (e) { console.error("Audio init failed", e); }
  }

  public stop() {
    if (this.loopInterval) clearInterval(this.loopInterval);
    this.oscillators.forEach(o => { try { o.stop(); } catch (e) { } });
    this.oscillators = [];
    if (this.ctx) { this.ctx.close(); this.ctx = null; }
  }

  public setVolume(vol: number) {
    if (this.ctx && this.masterVolume) {
      this.masterVolume.gain.setValueAtTime(Math.max(0, Math.min(1, vol)), this.ctx.currentTime);
    }
  }

  public setMode(mode: Location) { this.currentMode = mode; }

  private playTone(freq: number, duration: number, type: OscillatorType = "sine") {
    if (!this.ctx || !this.masterVolume) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration - 0.1);
    osc.connect(gain);
    gain.connect(this.masterVolume);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
    this.oscillators.push(osc);
    setTimeout(() => { this.oscillators = this.oscillators.filter(o => o !== osc); }, duration * 1000 + 100);
  }

  private runLoop() {
    let tick = 0;
    this.loopInterval = setInterval(() => {
      if (!this.ctx) return;
      const modeNotes: Record<Location, [number[], number, OscillatorType]> = {
        hub: [[261.63, 329.63, 392.00, 493.88], 4, "sine"],
        about: [[261.63, 329.63, 392.00, 493.88], 4, "sine"],
        tech: [[293.66, 349.23, 440.00, 523.25], 2, "triangle"],
        projects: [[261.63, 329.63, 392.00, 440.00], 3, "sine"],
        experience: [[261.63, 329.63, 392.00, 440.00], 3, "sine"],
        photography: [[329.63, 392.00, 493.88, 587.33], 3, "sine"],
        art: [[220.00, 261.63, 329.63, 392.00], 5, "sine"],
        leadership: [[261.63, 329.63, 392.00, 440.00], 4, "sine"],
        achievements: [[261.63, 329.63, 392.00, 440.00], 4, "sine"],
        contact: [[261.63, 329.63, 392.00, 440.00], 4, "sine"],
      };
      const [notes, dur, type] = modeNotes[this.currentMode] ?? modeNotes.hub;
      this.playTone(notes[tick % notes.length], dur, type);
      tick++;
    }, 2000);
  }
}

// ─── Home ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [activeLocation, setActiveLocation] = useState<Location>("hub");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasEnteredMonorail, setHasEnteredMonorail] = useState(false);
  const synthRef = useRef<AmbientSynth | null>(null);

  useEffect(() => {
    synthRef.current = new AmbientSynth();
    return () => { synthRef.current?.stop(); };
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

  // Called by MonorailHub when a station is selected
  const handleNavigation = (to: Location | string) => {
    const dest = to as Location;
    if (dest === activeLocation) return;
    setHasEnteredMonorail(true);
    synthRef.current?.setMode(dest);
    setIsTransitioning(true);
    setTimeout(() => { setActiveLocation(dest); }, 800);
    setTimeout(() => { setIsTransitioning(false); }, 1600);
  };

  // Called by any pavilion "Back" button — returns straight to monorail interior carriage
  const handleBack = () => {
    setHasEnteredMonorail(true);
    synthRef.current?.setMode("hub");
    setIsTransitioning(true);
    setTimeout(() => { setActiveLocation("hub"); }, 600);
    setTimeout(() => { setIsTransitioning(false); }, 1400);
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", background: "#F4F1EA", overflow: "hidden" }}>

      {/* ── MAIN SCREENS ──────────────────────────────────────────────────── */}
      <main style={{ width: "100%", minHeight: "100vh" }}>
        <AnimatePresence mode="wait">

          {/* MONORAIL HUB */}
          {activeLocation === "hub" && (
            <motion.div
              key="hub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <MonorailHub
                initialStage={hasEnteredMonorail ? "interior" : "closed"}
                onEnter={() => setHasEnteredMonorail(true)}
                onNavigate={handleNavigation}
                soundEnabled={soundEnabled}
                toggleSound={toggleSound}
              />
            </motion.div>
          )}

          {activeLocation === "about" && (
            <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <VisitorCenter onBack={handleBack} onNavigate={handleNavigation} />
            </motion.div>
          )}

          {activeLocation === "tech" && (
            <motion.div key="tech" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <TechPavilion onBack={handleBack} />
            </motion.div>
          )}

          {activeLocation === "projects" && (
            <motion.div key="projects" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <ProjectExpedition onBack={handleBack} />
            </motion.div>
          )}

          {activeLocation === "experience" && (
            <motion.div key="experience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <ExperiencePavilion onBack={handleBack} />
            </motion.div>
          )}

          {activeLocation === "photography" && (
            <motion.div key="photography" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <PhotographyGardens onBack={handleBack} onNavigate={handleNavigation} />
            </motion.div>
          )}

          {activeLocation === "art" && (
            <motion.div key="art" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <ArtMuseum onBack={handleBack} />
            </motion.div>
          )}

          {activeLocation === "leadership" && (
            <motion.div key="leadership" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <CommunitySquare onBack={handleBack} />
            </motion.div>
          )}

          {activeLocation === "achievements" && (
            <motion.div key="achievements" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <HallOfFame onBack={handleBack} />
            </motion.div>
          )}

          {activeLocation === "contact" && (
            <motion.div key="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <GrandExitStation onBack={handleBack} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* ── TRANSITION OVERLAY (for pavilion → pavilion) ──────────────────── */}
      <AnimatePresence>
        {isTransitioning && activeLocation !== "hub" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed", inset: 0, zIndex: 50,
              background: "#0D0B08",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              gap: "12px",
            }}
          >
            <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, transparent, #C9A84C, transparent)", marginBottom: "4px" }} />
            <span style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(201,168,76,0.6)" }}>
              Daanish Land Express
            </span>
            <div style={{ display: "flex", gap: "6px" }}>
              {[0, 1, 2].map(i => (
                <motion.div key={i} style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#C9A84C" }}
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.25 }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
