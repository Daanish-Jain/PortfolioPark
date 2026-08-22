"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, FileText, Send, Check } from "lucide-react";
import { Github, Linkedin } from "@/components/SocialIcons";

interface GrandExitStationProps {
  onBack: () => void;
}

export default function GrandExitStation({ onBack }: GrandExitStationProps) {
  const [copied, setCopied] = useState(false);
  const [departed, setDeparted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("daanishjain.work@gmail.com");
    setCopied(true);
    setDeparted(true); // Train departs when user copies email or clicks contact
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <div className="relative w-full min-h-screen py-16 px-4 md:px-8 bg-gradient-to-b from-[#F4F1EA] via-amber-50/20 to-stone-cream font-sans flex flex-col justify-between overflow-hidden">
      
      {/* Top HUD */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border-stone hover:border-royal-blue bg-white text-text-dark font-mono text-xs rounded-full flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Plaza
        </button>
        
        <span className="text-[10px] font-mono tracking-widest text-text-muted bg-white px-3 py-1 border border-border-stone rounded-full uppercase">
          ATTRACTION // GRAND EXIT STATION
        </span>
      </div>

      {/* Station Central Board */}
      <div className="max-w-4xl w-full mx-auto my-12 z-10 text-center space-y-10 flex flex-col items-center justify-center flex-1">
        <div className="space-y-4">
          <span className="text-xs font-mono text-warm-gold uppercase tracking-widest block">{"// THE TERMINAL BOARD"}</span>
          <h2 className="text-4xl md:text-6xl font-serif text-text-dark tracking-tight leading-tight">
            Let&apos;s Build Something<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-royal-blue to-soft-emerald">
              Amazing Together.
            </span>
          </h2>
          <p className="text-sm text-text-muted max-w-lg mx-auto leading-relaxed">
            I am always open to exploring research collaborations, software consulting, or product-building opportunities. Drop me a line.
          </p>
        </div>

        {/* Contact Plaque Card */}
        <div className="w-full max-w-2xl bg-white border border-border-stone p-6 md:p-8 rounded-2xl shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Email copying widget */}
            <button
              onClick={copyEmail}
              className="flex items-center justify-between p-4 bg-stone-cream/45 hover:bg-stone-cream border border-border-stone hover:border-royal-blue rounded-xl text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-border-stone text-royal-blue">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-serif font-bold text-text-dark">Email</h4>
                  <p className="text-[10px] text-text-muted font-mono">daanishjain.work@gmail.com</p>
                </div>
              </div>
              <div className="text-[10px] font-mono text-royal-blue">
                {copied ? <Check className="w-4 h-4 text-soft-emerald" /> : "Copy"}
              </div>
            </button>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/daanishjain"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDeparted(true)}
              className="flex items-center justify-between p-4 bg-stone-cream/45 hover:bg-stone-cream border border-border-stone hover:border-royal-blue rounded-xl text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-border-stone text-royal-blue">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-serif font-bold text-text-dark">LinkedIn</h4>
                  <p className="text-[10px] text-text-muted font-mono">daanishjain</p>
                </div>
              </div>
              <span className="text-xs text-text-muted font-mono opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/daanishjain"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDeparted(true)}
              className="flex items-center justify-between p-4 bg-stone-cream/45 hover:bg-stone-cream border border-border-stone hover:border-royal-blue rounded-xl text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-border-stone text-text-dark">
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-serif font-bold text-text-dark">GitHub</h4>
                  <p className="text-[10px] text-text-muted font-mono">daanishjain</p>
                </div>
              </div>
              <span className="text-xs text-text-muted font-mono opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
            </a>

            {/* Resume */}
            <a
              href="#"
              onClick={() => setDeparted(true)}
              className="flex items-center justify-between p-4 bg-stone-cream/45 hover:bg-stone-cream border border-border-stone hover:border-royal-blue rounded-xl text-left transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-border-stone text-soft-emerald">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-serif font-bold text-text-dark">Resume</h4>
                  <p className="text-[10px] text-text-muted font-mono">Download PDF</p>
                </div>
              </div>
              <span className="text-xs text-text-muted font-mono opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
            </a>

          </div>
        </div>

        {/* Departing train layout animation in the background station */}
        <div className="w-full max-w-xl h-24 relative overflow-hidden border-b border-border-stone/40 flex items-end">
          {/* Tracks */}
          <div className="absolute bottom-0 w-full h-1 bg-amber-900/20" />
          
          {/* Steam Train representation */}
          <motion.div
            className="flex items-end mb-0.5 text-3xl select-none"
            animate={departed ? { x: "120vw" } : { x: "-20vw" }}
            initial={{ x: "0%" }}
            transition={{ duration: 6, ease: "easeInOut" }}
          >
            🚂🚋🚋💨
          </motion.div>

          <span className="absolute bottom-2 left-4 text-[9px] font-mono text-text-muted">
            {departed ? "TRAIN DEPARTED // THANK YOU FOR VISITING" : "STAND BEHIND YELLOW LINE // CLICK TO BOARD"}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-border-stone/40 text-[10px] font-mono text-text-muted">
        Grand Exit Station // End of route. Thank you for visiting the park.
      </div>
    </div>
  );
}
