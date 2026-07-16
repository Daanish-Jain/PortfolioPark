"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Camera, MapPin, Calendar, Volume2, VolumeX, Eye } from "lucide-react";

interface PhotoItem {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
  date: string;
  settings: string;
  desc: string;
}

const PHOTOS: PhotoItem[] = [
  {
    id: "photo-1",
    title: "Urban Shadows",
    category: "Street",
    image: "/gallery/street-1.jpg",
    location: "Tokyo, Japan",
    date: "Nov 2025",
    settings: "35mm • f/2.0 • ISO 400 • 1/250s",
    desc: "Chiaroscuro lighting casting long dramatic shadows across a rainy street in Shibuya."
  },
  {
    id: "photo-2",
    title: "Celestial Peaks",
    category: "Landscape",
    image: "/gallery/landscape-1.jpg",
    location: "Himachal Pradesh, India",
    date: "Jan 2026",
    settings: "24mm • f/8.0 • ISO 100 • 1/100s",
    desc: "Snow-capped Himalayan ridge catching the first golden rays of dawn."
  },
  {
    id: "photo-3",
    title: "Brutalist Geometry",
    category: "Architecture",
    image: "/gallery/architecture-1.jpg",
    location: "New Delhi, India",
    date: "Aug 2025",
    settings: "50mm • f/4.0 • ISO 200 • 1/500s",
    desc: "High-contrast geometric study of concrete structures and stark shadows."
  },
  {
    id: "photo-5",
    title: "Neon Reflections",
    category: "Street",
    image: "/gallery/street-2.jpg",
    location: "Hong Kong",
    date: "Oct 2025",
    settings: "50mm • f/1.8 • ISO 800 • 1/160s",
    desc: "Cyberpunk aesthetic reflections on puddles beneath glowing neon billboards."
  },
  {
    id: "photo-6",
    title: "Whispering Dunes",
    category: "Landscape",
    image: "/gallery/landscape-2.jpg",
    location: "Jaisalmer, Rajasthan",
    date: "Dec 2025",
    settings: "70mm • f/5.6 • ISO 100 • 1/800s",
    desc: "Serrated crests of wind-blown desert sand dunes fading into the evening haze."
  },
  {
    id: "photo-7",
    title: "Symmetric Atrium",
    category: "Architecture",
    image: "/gallery/architecture-2.jpg",
    location: "Singapore",
    date: "Sep 2025",
    settings: "16mm • f/11 • ISO 100 • 0.5s",
    desc: "Wide-angle symmetrical perspective of a modern futuristic atrium ceiling."
  }
];

interface PhotographyGardensProps {
  onBack: () => void;
}

export default function PhotographyGardens({ onBack }: PhotographyGardensProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [gardenSound, setGardenSound] = useState(false);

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
        
        {/* Garden Sound Control */}
        <button
          onClick={() => setGardenSound(!gardenSound)}
          className="px-4 py-2 border border-border-stone bg-white text-text-muted hover:text-royal-blue font-mono text-[10px] rounded-full flex items-center gap-1.5 cursor-pointer"
        >
          {gardenSound ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-royal-blue animate-pulse" /> BIRDS CHIRPING ON
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5" /> SOUNDS MUTED
            </>
          )}
        </button>
      </div>

      {/* Garden Trail Layout */}
      <div className="max-w-6xl w-full mx-auto my-12 z-10 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono text-soft-emerald uppercase tracking-widest block">// BOTANICAL TRAIL</span>
          <h2 className="text-3xl md:text-5xl font-serif text-text-dark">Nature Photography Gardens</h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Stroll through quiet gravel pathways. Each frame hangs from wrought-iron stands amongst local flora. Click any frame to inspect details.
          </p>
        </div>

        {/* Frames Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.id}
              className="flex flex-col items-center space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              {/* Elegant Illuminated Gilded Frame */}
              <div 
                onClick={() => setSelectedPhoto(photo)}
                className="relative p-4 bg-white border border-border-stone hover:border-warm-gold/50 shadow-sm hover:shadow-md cursor-pointer transition-all rounded-lg group max-w-[340px]"
              >
                {/* Brass hook attachment representation */}
                <div className="absolute top-[-16px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-warm-gold border border-amber-900/30" />
                  <div className="w-0.5 h-4 bg-amber-900/30" />
                </div>

                {/* Picture Container */}
                <div className="overflow-hidden rounded-md border border-border-stone">
                  {/* Since image might not load, we fallback to showing title if path is broken */}
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-48 object-cover group-hover:scale-103 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback visual
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  {/* Decorative placeholder if image missing */}
                  <div className="w-full h-48 bg-stone-cream flex flex-col items-center justify-center p-4 text-center border-b border-border-stone">
                    <Camera className="w-8 h-8 text-warm-gold/40 mb-2" />
                    <span className="text-xs font-serif font-semibold text-text-dark">{photo.title}</span>
                    <span className="text-[9px] font-mono text-text-muted mt-1 uppercase tracking-wider">{photo.category}</span>
                  </div>
                </div>

                {/* Plaque info */}
                <div className="mt-3.5 text-center border-t border-border-stone/40 pt-3">
                  <h4 className="font-serif text-sm text-text-dark font-bold group-hover:text-warm-gold transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-[9px] uppercase font-mono text-text-muted tracking-wider mt-0.5">
                    {photo.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox details */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="fixed inset-0 bg-[#FAF8F4]/95 backdrop-blur-xs"
            />

            {/* Frame Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl w-full bg-white border border-border-stone rounded-2xl overflow-hidden shadow-lg z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Photo Display */}
              <div className="flex-1 bg-stone-cream flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-border-stone">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="max-h-[40vh] md:max-h-[70vh] w-auto object-contain rounded-md border border-border-stone"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
                <div className="p-8 text-center flex flex-col items-center">
                  <Camera className="w-12 h-12 text-warm-gold/40 mb-3" />
                  <span className="text-lg font-serif text-text-dark">{selectedPhoto.title}</span>
                </div>
              </div>

              {/* Sidebar plaque info */}
              <div className="w-full md:w-80 p-6 md:p-8 flex flex-col justify-between bg-white">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono text-royal-blue uppercase tracking-widest block mb-1">
                      {selectedPhoto.category}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-text-dark">{selectedPhoto.title}</h3>
                  </div>

                  <div className="space-y-3.5 text-xs text-text-muted">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-text-muted" />
                      <span>{selectedPhoto.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-text-muted" />
                      <span>{selectedPhoto.date}</span>
                    </p>
                    <p className="p-2.5 border border-border-stone bg-stone-cream font-mono text-[10px] text-text-muted rounded flex items-center gap-2">
                      <Camera className="w-4 h-4 text-text-muted" />
                      <span>{selectedPhoto.settings}</span>
                    </p>
                  </div>

                  <p className="text-xs text-text-muted leading-relaxed italic border-l-2 border-border-stone pl-3">
                    &ldquo;{selectedPhoto.desc}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="mt-8 w-full py-2 bg-stone-cream hover:bg-stone-cream/80 border border-border-stone text-xs font-mono text-text-dark rounded-full cursor-pointer transition-all"
                >
                  Close Plaque
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Photography Gardens // Nature trail coordinates.
      </div>
    </div>
  );
}
