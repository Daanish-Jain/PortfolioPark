"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles, Sliders, Play, Maximize2, X } from "lucide-react";

interface ArtItem {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
  desc: string;
  creationTool: string;
}

const ART_ITEMS: ArtItem[] = [
  {
    id: "art-1",
    title: "Concert Celebration",
    category: "Visual Arts",
    image: "/gallery/encore.png",
    date: "Feb 2025",
    desc: "A surreal visual capture of live music celebration, exploring high dynamic range color gradients and lighting atmospheres.",
    creationTool: "Night Exposure & Custom Color Grading"
  },
  {
    id: "art-2",
    title: "Caged Beast",
    category: "Visual Storytelling",
    image: "/gallery/caged beast.png",
    date: "Dec 2025",
    desc: "A conceptual piece playing with blur, focus, and focal boundaries to evoke emotion and confinement.",
    creationTool: "Selective Focus & Negative Space"
  },
  {
    id: "art-3",
    title: "Beacon in the Mist",
    category: "Architecture & Light",
    image: "/gallery/lighthouse (1).jpg",
    date: "Mar 2025",
    desc: "Architectural study of structural silhouette against atmospheric fog, exploring contrast and solitary geometry.",
    creationTool: "Atmospheric Telephoto Exposure"
  },
  {
    id: "art-4",
    title: "Sleepy Wilderness",
    category: "Fine Art",
    image: "/gallery/sleepyyy.png",
    date: "Dec 2025",
    desc: "A peaceful moment frozen in time, capturing natural textures, feline form, and ambient afternoon shade.",
    creationTool: "Natural Lighting Telephoto Study"
  }
];

interface ArtMuseumProps {
  onBack: () => void;
}

export default function ArtMuseum({ onBack }: ArtMuseumProps) {
  const [selectedArt, setSelectedArt] = useState<ArtItem>(ART_ITEMS[0]);
  const [lightIntensity, setLightIntensity] = useState<number>(85); // 0 to 100 representing spotlight brightness
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-stone-cream font-sans bg-blueprint-grid flex flex-col justify-between overflow-hidden">
      
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // MODERN ART MUSEUM
        </span>
      </div>

      {/* Main Exhibition Hall */}
      <div className="max-w-6xl w-full mx-auto my-12 grid grid-cols-1 lg:grid-cols-5 gap-8 z-10 items-stretch">
        
        {/* Spotlight Exhibition Canvas */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-border-stone shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px] items-center">
          {/* Spotlight Effect overlay based on lightIntensity */}
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-radial-gradient from-amber-100/50 via-transparent to-transparent pointer-events-none transition-all duration-300"
            style={{ 
              opacity: lightIntensity / 100, 
              background: `radial-gradient(circle, rgba(212, 164, 77, ${0.4 * (lightIntensity / 100)}) 0%, rgba(255,255,255,0) 70%)` 
            }}
          />

          <div className="flex items-center justify-between w-full border-b border-border-stone/40 pb-4">
            <span className="text-xs font-mono text-text-dark font-bold uppercase tracking-wider">
              GALLERY ROOM // {selectedArt.title}
            </span>
            <button 
              onClick={() => setIsFullscreen(true)}
              className="p-1.5 border border-border-stone hover:border-royal-blue rounded-lg bg-white text-text-muted hover:text-text-dark cursor-pointer transition-all"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Canvas Plate */}
          <div className="my-6 w-full flex-1 bg-stone-cream rounded-xl relative overflow-hidden border border-border-stone flex items-center justify-center min-h-[260px]">
            {/* The image */}
            <img
              src={selectedArt.image}
              alt={selectedArt.title}
              className="max-h-[30vh] md:max-h-[45vh] w-auto object-contain rounded border border-border-stone shadow-sm transition-all"
              style={{ filter: `brightness(${0.4 + (lightIntensity / 100) * 0.6})` }}
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            {/* Generative details placeholder */}
            <div className="p-8 text-center flex flex-col items-center select-none">
              <Sparkles className="w-10 h-10 text-warm-gold/40 mb-3" />
              <span className="text-base font-serif font-bold text-text-dark">{selectedArt.title}</span>
              <span className="text-[10px] font-mono text-text-muted mt-1 uppercase tracking-wider">{selectedArt.creationTool}</span>
            </div>
          </div>

          <div className="flex items-center justify-between w-full text-[10px] font-mono text-text-muted">
            <span>SPOTLIGHT INTENSITY: {lightIntensity}%</span>
            <span>WALL TYPE: Matte White Marble</span>
          </div>
        </div>

        {/* Gallery Directory & Spotlight Controls */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-border-stone shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2 pb-4 border-b border-border-stone/40">
              <span className="text-xs font-mono text-royal-blue uppercase tracking-widest block">{"// EXHIBIT ROOM"}</span>
              <h3 className="text-2xl font-serif text-text-dark font-bold">Generative Canvases</h3>
              <p className="text-xs text-text-muted">Explore AI and mathematical visual studies.</p>
            </div>

            {/* Select Canvas */}
            <div className="space-y-2.5">
              <h4 className="text-[10px] font-mono uppercase font-bold text-text-dark tracking-wider">
                Exhibited Canvases
              </h4>
              <div className="flex flex-col gap-2">
                {ART_ITEMS.map((art) => (
                  <button
                    key={art.id}
                    onClick={() => setSelectedArt(art)}
                    className={`p-3 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                      selectedArt.id === art.id
                        ? "border-royal-blue bg-royal-blue/5 text-text-dark font-semibold"
                        : "border-border-stone bg-stone-cream/30 text-text-muted hover:bg-stone-cream"
                    }`}
                  >
                    <div>{art.title}</div>
                    <span className="text-[9px] font-mono uppercase text-text-muted opacity-80 block mt-0.5">
                      {art.creationTool}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Spotlight Brightness Control Slider */}
            <div className="space-y-2.5 p-4 bg-stone-cream rounded-xl border border-border-stone">
              <h4 className="text-[10px] font-mono uppercase font-bold text-text-dark flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-warm-gold" /> Spotlight Controls
              </h4>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={lightIntensity}
                  onChange={(e) => setLightIntensity(Number(e.target.value))}
                  className="flex-1 accent-royal-blue h-1 bg-border-stone rounded-full cursor-pointer"
                />
                <span className="text-[11px] font-mono text-text-dark font-bold w-8 text-right">
                  {lightIntensity}%
                </span>
              </div>
              <p className="text-[9px] text-text-muted leading-relaxed">
                Slide the control to adjust ambient illuminations. Higher intensities reveal details.
              </p>
            </div>

            {/* Description Card */}
            <p className="text-xs text-text-muted leading-relaxed italic border-l-2 border-border-stone pl-3">
              &ldquo;{selectedArt.desc}&rdquo;
            </p>
          </div>

          <div className="text-[9px] font-mono text-text-muted border-t border-border-stone/40 pt-4 text-center">
            MUSEUM LIGHTING SYSTEM v1.0
          </div>
        </div>
      </div>

      {/* Fullscreen Art overlay */}
      <AnimatePresence>
        {isFullscreen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-between bg-stone-cream p-6">
            <div className="flex items-center justify-between border-b border-border-stone/40 pb-4">
              <span className="text-sm font-serif font-bold text-text-dark">{selectedArt.title}</span>
              <button 
                onClick={() => setIsFullscreen(false)}
                className="px-4 py-2 border border-border-stone bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1 cursor-pointer transition-all hover:scale-105"
              >
                <X className="w-4 h-4" /> Close Gallery Mode
              </button>
            </div>

            <div className="flex-1 my-6 flex items-center justify-center overflow-hidden">
              <img
                src={selectedArt.image}
                alt={selectedArt.title}
                className="max-h-[75vh] w-auto object-contain rounded border border-border-stone"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
              <div className="p-8 text-center flex flex-col items-center">
                <Sparkles className="w-12 h-12 text-warm-gold/40 mb-3" />
                <span className="text-lg font-serif text-text-dark">{selectedArt.title}</span>
                <span className="text-xs text-text-muted mt-1 italic">{selectedArt.creationTool}</span>
              </div>
            </div>

            <div className="text-center text-[10px] font-mono text-text-muted uppercase">
              Spotlight Display Rooms // Fullscreen Canvas
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Modern Art Museum // Generative graphics showcases.
      </div>
    </div>
  );
}
