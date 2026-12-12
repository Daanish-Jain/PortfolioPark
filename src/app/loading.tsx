"use client";

import { usePathname } from "next/navigation";

interface ThemeConfig {
  bg: string;
  text: string;
  accent: string;
  ringBorder: string;
  title: string;
  subtitle: string;
  badge: string;
}

const ROUTE_THEMES: Record<string, ThemeConfig> = {
  "/about": {
    bg: "#b7030d",
    text: "#ffffff",
    accent: "#ffffff",
    ringBorder: "rgba(255,255,255,0.25)",
    title: "Visitor Center",
    subtitle: "Stepping into the atrium...",
    badge: "ORIGIN PAVILION",
  },
  "/photography": {
    bg: "#120618",
    text: "#fce7f3",
    accent: "#ec4899",
    ringBorder: "rgba(236,72,153,0.25)",
    title: "Photography Gardens",
    subtitle: "Developing 3D vistas & cherry blossoms...",
    badge: "THROUGH MY LENS",
  },
  "/projects": {
    bg: "#F4F1EA",
    text: "#1e293b",
    accent: "#2563eb",
    ringBorder: "rgba(37,99,235,0.2)",
    title: "Project Expedition",
    subtitle: "Calibrating expedition systems...",
    badge: "ENGINEERING",
  },
  "/experience": {
    bg: "#FAF8F4",
    text: "#2A2621",
    accent: "#8A5A36",
    ringBorder: "rgba(138,90,54,0.22)",
    title: "The Academy",
    subtitle: "Opening the research halls...",
    badge: "ACADEMIC PAVILION",
  },
  "/art": {
    bg: "#F4F1EA",
    text: "#1f2937",
    accent: "#d4a44d",
    ringBorder: "rgba(212,164,77,0.25)",
    title: "Modern Art Museum",
    subtitle: "Illuminating the gallery...",
    badge: "AN ARTIST'S WAY",
  },
  "/tech": {
    bg: "#0B1120",
    text: "#e2e8f0",
    accent: "#38bdf8",
    ringBorder: "rgba(56,189,248,0.25)",
    title: "Tech Pavilion",
    subtitle: "Initializing neural modules...",
    badge: "SYSTEMS & AI",
  },
  "/leadership": {
    bg: "#F4F1EA",
    text: "#1e293b",
    accent: "#10b981",
    ringBorder: "rgba(16,185,129,0.22)",
    title: "Community Square",
    subtitle: "Gathering outreach stories...",
    badge: "LEADERSHIP & IMPACT",
  },
  "/achievements": {
    bg: "#14110C",
    text: "#F4F1EA",
    accent: "#E5A84D",
    ringBorder: "rgba(229,168,77,0.25)",
    title: "Hall of Fame",
    subtitle: "Polishing the accolades...",
    badge: "HONORS & AWARDS",
  },
  "/contact": {
    bg: "#0D0B08",
    text: "#F4F1EA",
    accent: "#E5A84D",
    ringBorder: "rgba(229,168,77,0.25)",
    title: "Grand Exit Station",
    subtitle: "Preparing your departure...",
    badge: "CONNECT",
  },
};

const DEFAULT_THEME: ThemeConfig = {
  bg: "#0D0B08",
  text: "#F4F1EA",
  accent: "#C9A84C",
  ringBorder: "rgba(201,168,76,0.22)",
  title: "Daanish Land Express",
  subtitle: "Boarding the monorail...",
  badge: "PORTFOLIO PARK",
};

export default function Loading() {
  const pathname = usePathname();
  const theme = ROUTE_THEMES[pathname] ?? DEFAULT_THEME;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center transition-colors duration-300"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Orbital / Monorail Track Spinner */}
      <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: theme.ringBorder }}
        />
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
          style={{ borderTopColor: theme.accent, animationDuration: "1.1s" }}
        />
        <div
          className="w-2.5 h-2.5 rounded-full animate-pulse"
          style={{ backgroundColor: theme.accent }}
        />
      </div>

      {/* Pavilion Badge */}
      <span
        className="font-mono text-[9px] uppercase tracking-[0.35em] px-3 py-1 rounded-full border mb-3 opacity-80"
        style={{ borderColor: theme.ringBorder, color: theme.accent }}
      >
        {theme.badge}
      </span>

      {/* Pavilion Title */}
      <h2 className="font-serif text-xl sm:text-2xl tracking-wide mb-1.5">
        {theme.title}
      </h2>

      {/* Subtitle */}
      <p className="font-mono text-[11px] tracking-widest opacity-60">
        {theme.subtitle}
      </p>
    </div>
  );
}
