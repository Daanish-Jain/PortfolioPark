"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Camera, MapPin, Calendar } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Street" | "Landscape" | "Architecture" | "Digital Art";
  image: string;
  location?: string;
  date?: string;
  cameraSettings?: string;
  description: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "photo-1",
    title: "Urban Shadows",
    category: "Street",
    image: "/gallery/street-1.jpg",
    location: "Tokyo, Japan",
    date: "Nov 2025",
    cameraSettings: "35mm • f/2.0 • ISO 400 • 1/250s",
    description: "Chiaroscuro lighting casting long dramatic shadows across a rainy street in Shibuya."
  },
  {
    id: "photo-2",
    title: "Celestial Peaks",
    category: "Landscape",
    image: "/gallery/landscape-1.jpg",
    location: "Himachal Pradesh, India",
    date: "Jan 2026",
    cameraSettings: "24mm • f/8.0 • ISO 100 • 1/100s",
    description: "Snow-capped Himalayan ridge catching the first golden rays of dawn."
  },
  {
    id: "photo-3",
    title: "Brutalist Geometry",
    category: "Architecture",
    image: "/gallery/architecture-1.jpg",
    location: "New Delhi, India",
    date: "Aug 2025",
    cameraSettings: "50mm • f/4.0 • ISO 200 • 1/500s",
    description: "High-contrast geometric study of concrete structures and stark shadows."
  },
  {
    id: "photo-4",
    title: "Synthetic Dreams",
    category: "Digital Art",
    image: "/gallery/digital-1.jpg",
    location: "AI Synthesis",
    date: "Mar 2026",
    cameraSettings: "Stable Diffusion + Custom Post Processing",
    description: "A futuristic exploration of neural networks visualized as flowing bio-luminescent fiber paths."
  },
  {
    id: "photo-5",
    title: "Neon Reflections",
    category: "Street",
    image: "/gallery/street-2.jpg",
    location: "Hong Kong",
    date: "Oct 2025",
    cameraSettings: "50mm • f/1.8 • ISO 800 • 1/160s",
    description: "Cyberpunk aesthetic reflections on puddles beneath glowing neon billboards."
  },
  {
    id: "photo-6",
    title: "Whispering Dunes",
    category: "Landscape",
    image: "/gallery/landscape-2.jpg",
    location: "Jaisalmer, Rajasthan",
    date: "Dec 2025",
    cameraSettings: "70mm • f/5.6 • ISO 100 • 1/800s",
    description: "Serrated crests of wind-blown desert sand dunes fading into the evening haze."
  },
  {
    id: "photo-7",
    title: "Symmetric Atrium",
    category: "Architecture",
    image: "/gallery/architecture-2.jpg",
    location: "Singapore",
    date: "Sep 2025",
    cameraSettings: "16mm • f/11 • ISO 100 • 0.5s",
    description: "Wide-angle symmetrical perspective of a modern futuristic atrium ceiling."
  },
  {
    id: "photo-8",
    title: "Cognitive Map",
    category: "Digital Art",
    image: "/gallery/digital-2.jpg",
    location: "Generative Code",
    date: "Apr 2026",
    cameraSettings: "Three.js Canvas Render",
    description: "Generative point cloud structures exploring computer vision depth fields."
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ["All", "Street", "Landscape", "Architecture", "Digital Art"];

  const filteredItems = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="space-y-10">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono border transition-all duration-300 ${
              activeCategory === category
                ? "bg-electric-blue border-electric-blue text-white shadow-lg shadow-blue-500/25"
                : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Masonry Layout */}
      <motion.div 
        layout 
        className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative break-inside-avoid bg-card-bg border border-zinc-800/80 rounded-xl overflow-hidden group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-zinc-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10">
                <span className="text-[10px] font-mono text-electric-blue uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                {item.location && (
                  <p className="text-xs text-zinc-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-500" /> {item.location}
                  </p>
                )}
                <ZoomIn className="absolute top-4 right-4 w-4 h-4 text-zinc-400" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox / Expanded View */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-zinc-950/95 backdrop-blur-md"
            />

            {/* Lightbox Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-5xl w-full bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Image Box */}
              <div className="flex-1 bg-zinc-950 flex items-center justify-center overflow-hidden">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="max-h-[50vh] md:max-h-[80vh] w-auto object-contain"
                />
              </div>

              {/* Sidebar Info */}
              <div className="w-full md:w-80 p-6 md:p-8 border-t md:border-t-0 md:border-l border-zinc-800 flex flex-col justify-between bg-zinc-900/90">
                <div className="space-y-6">
                  {/* Category & Title */}
                  <div>
                    <span className="text-xs font-mono text-emerald-green uppercase tracking-wider block mb-1">
                      {selectedItem.category}
                    </span>
                    <h3 className="text-xl font-extrabold text-white">{selectedItem.title}</h3>
                  </div>

                  {/* Metadata */}
                  <div className="space-y-3 text-sm text-zinc-400">
                    {selectedItem.location && (
                      <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-zinc-500" />
                        <span>{selectedItem.location}</span>
                      </p>
                    )}
                    {selectedItem.date && (
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-zinc-500" />
                        <span>{selectedItem.date}</span>
                      </p>
                    )}
                    {selectedItem.cameraSettings && (
                      <p className="flex items-center gap-2 text-xs font-mono border border-zinc-800 bg-zinc-950/50 p-2 rounded">
                        <Camera className="w-4 h-4 text-zinc-500" />
                        <span>{selectedItem.cameraSettings}</span>
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-800 mt-6 md:mt-0">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="w-full flex items-center justify-center gap-2 py-2 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-sm font-mono text-white rounded-lg transition-all"
                  >
                    <X className="w-4 h-4" /> Close Lightbox
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
