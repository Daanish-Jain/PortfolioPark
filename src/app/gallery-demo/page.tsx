import React from "react";
import CurvedGallery, { GalleryItem } from "@/components/CurvedGallery";
import Link from "next/link";

const DEMO_ITEMS: GalleryItem[] = [
  {
    id: "item-1",
    title: "Never Too Old to Learn",
    description: "Walking the alleyways of Pondicherry at noon, a man engulfed in gaining knowledge.",
    image: "/gallery/road (1).jpg",
    href: "#",
  },
  {
    id: "item-2",
    title: "City Rush",
    description: "Chiaroscuro lighting and double exposure capturing urban energy at sunset.",
    image: "/gallery/Architecture.jpg",
    href: "#",
  },
  {
    id: "item-3",
    title: "Pagoda & Mt. Fuji",
    description: "Architectural study of traditional pagoda silhouetted against Mount Fuji.",
    image: "/gallery/Architecture-2.jpg",
    href: "#",
  },
  {
    id: "item-4",
    title: "Concert Celebration",
    description: "Live concert visual celebration filled with vibrant light and surreal stage haze.",
    image: "/gallery/encore.png",
    href: "#",
  },
  {
    id: "item-5",
    title: "Caged Beast",
    description: "Visual exploration where the subject is blurred and focus locks onto confinement.",
    image: "/gallery/caged beast.png",
    href: "#",
  },
  {
    id: "item-6",
    title: "Beacon in the Mist",
    description: "Atmospheric perspective of a solitary lighthouse towering through ocean fog.",
    image: "/gallery/lighthouse (1).jpg",
    href: "#",
  },
  {
    id: "item-7",
    title: "Sleepy Wilderness",
    description: "Afternoon nap in the forest with rich natural lighting and dappled shade.",
    image: "/gallery/sleepyyy.png",
    href: "#",
  },
  {
    id: "item-8",
    title: "Abarth 24 Spider",
    description: "Sleek automotive curves catching sunset light along a tranquil highway.",
    image: "/gallery/Car.jpeg",
    href: "#",
  },
];

export default function GalleryDemoPage() {
  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col">
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Header */}
      <header className="relative z-50 p-6 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-[family-name:var(--font-playfair)] italic text-white">
            Curved Gallery Demo
          </h1>
          <p className="text-xs font-mono text-zinc-400 mt-1 uppercase tracking-widest">
            Drag to rotate • Scroll to spin
          </p>
        </div>
        <Link 
          href="/" 
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-mono backdrop-blur-md transition-colors border border-white/10"
        >
          Return Home
        </Link>
      </header>

      {/* The Gallery Component */}
      <main className="flex-1 relative z-10 w-full flex items-center justify-center -mt-10">
        <CurvedGallery items={DEMO_ITEMS} />
      </main>
      
      {/* Bottom gradient fade for cinematic feel */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
    </div>
  );
}
