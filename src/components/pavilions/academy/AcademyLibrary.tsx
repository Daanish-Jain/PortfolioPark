"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, ArrowLeft, ArrowRight, Bookmark, Compass, Search, GraduationCap } from "lucide-react";

interface AcademyLibraryProps {
  onBackToHall: () => void;
  onGoToCourtyard: () => void;
}

export default function AcademyLibrary({ onBackToHall, onGoToCourtyard }: AcademyLibraryProps) {
  const [selectedBook, setSelectedBook] = useState<number | null>(0);

  const libraryTomes = [
    {
      id: 0,
      title: "Foundations of Artificial Intelligence",
      callNumber: "LIB-AI-01",
      author: "Broad Research Exploration",
      spineColor: "#8A5A36",
      tag: "Artificial Intelligence",
      synopsis: "My fascination with AI centers on building intelligent agents that perceive, reason, and act within dynamic real-world environments. I explore both classical probabilistic methods and modern deep foundation models.",
      quote: "Understanding machine intelligence requires appreciating both mathematical principles and empirical behavior."
    },
    {
      id: 1,
      title: "Perception & Computer Vision Systems",
      callNumber: "LIB-CV-04",
      author: "Spatial Geometry & Neural Features",
      spineColor: "#3B6FD8",
      tag: "Computer Vision",
      synopsis: "Teaching machines to interpret optical sensor feeds has been a core research passion. From polynomial spline curve fitting to attention backbones, I love crafting perception pipelines that operate in real time.",
      quote: "Vision is not merely capturing pixels — it is constructing a meaningful model of the physical world."
    },
    {
      id: 2,
      title: "Machine Learning at the Edge",
      callNumber: "LIB-ML-09",
      author: "Quantization & Embedded TensorRT",
      spineColor: "#3E5B45",
      tag: "Machine Learning",
      synopsis: "Deploying machine learning models onto resource-constrained edge hardware requires a deep understanding of memory bandwidth, TensorRT quantization, and low-level matrix computation.",
      quote: "The elegance of a model is proven when it runs efficiently on real-world silicon."
    },
    {
      id: 3,
      title: "Architectural Software Engineering",
      callNumber: "LIB-SE-12",
      author: "Modular Systems & Production Code",
      spineColor: "#C9A84C",
      tag: "Software Engineering",
      synopsis: "Writing maintainable, type-safe, and cleanly decoupled code is an art form. I care deeply about API design, component architecture, and responsive user experiences that feel delightful and robust.",
      quote: "Clean software architecture turns complex engineering challenges into enjoyable human experiences."
    },
    {
      id: 4,
      title: "Autonomous Navigation & Robotics",
      callNumber: "LIB-ROB-18",
      author: "ROS 2 & Control Networks",
      spineColor: "#A87232",
      tag: "Robotics & Controls",
      synopsis: "Connecting perceptual understanding with physical motor actuators through ROS nodes, trajectory planning, and safety envelopes. The intersection of code and physical motion is endlessly inspiring.",
      quote: "Autonomy is the ultimate synthesis of perception, planning, and control."
    }
  ];

  return (
    <div className="max-w-5xl w-full mx-auto space-y-8 animate-fadeIn">
      
      {/* Library Header */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#FBF8F2] via-[#F4EFE6] to-[#ECE4D6] border border-[#D5C6B0] shadow-sm relative overflow-hidden">
        
        {/* Soft Stained-Glass Window Light Effect */}
        <div
          className="absolute top-0 right-1/4 w-80 h-80 rounded-full pointer-events-none opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(201, 168, 76, 0.4) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest text-[#8A5A36] uppercase bg-white/80 px-2.5 py-0.5 rounded-full border border-[#D5C6B0]">
                EAST WING // THE ACADEMY LIBRARY
              </span>
              <span className="text-[10px] font-mono text-[#6E685C]">Reading Alcove</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#2A2621]">The Academy Library</h2>
            <p className="text-xs text-[#6E685C] max-w-xl leading-relaxed">
              A quiet repository of technical passions and ongoing curiosities. Pull a leather-bound volume from the oak shelves to read concise research interests.
            </p>
          </div>

          <button
            onClick={onBackToHall}
            className="px-4 py-2 text-xs font-mono rounded-xl bg-white border border-[#D5CEC2] hover:border-[#8A5A36] text-[#2A2621] flex items-center gap-2 transition-all cursor-pointer shadow-xs self-start md:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Grand Hall</span>
          </button>
        </div>
      </div>

      {/* The Oak Bookshelf Display */}
      <div className="p-6 md:p-8 rounded-3xl bg-[#FAF7F0] border border-[#D5C6B0] shadow-sm space-y-6">
        
        <div className="flex items-center justify-between pb-2 border-b border-[#E0D4C0]">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8476]">
            Interactive Shelved Volumes (Select to Read)
          </span>
          <span className="text-[10px] font-mono text-[#8A5A36]">
            Academic Reading Hall
          </span>
        </div>

        {/* The Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {libraryTomes.map((book, idx) => {
            const isSelected = selectedBook === idx;

            return (
              <motion.div
                key={book.id}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedBook(idx)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-[#8A5A36] shadow-md ring-2 ring-[#C9A84C]/40"
                    : "bg-[#FFFDF9] border-[#DDD5C7] hover:border-[#8A5A36] hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-2">
                    <span
                      className="w-2 h-8 rounded-sm"
                      style={{ backgroundColor: book.spineColor }}
                    />
                    <span className="text-[9px] font-mono text-[#8C8476] bg-[#F4EDE0] px-1.5 py-0.5 rounded">
                      {book.callNumber}
                    </span>
                  </div>

                  <h4 className="text-xs font-serif font-bold text-[#2A2621] mt-2">
                    {book.title}
                  </h4>
                  <span className="text-[10px] font-mono text-[#8A5A36] block mt-1">
                    {book.tag}
                  </span>
                </div>

                <div className="mt-4 pt-2 border-t border-[#EAE1D2] flex items-center justify-between text-[10px] font-mono text-[#8A5A36]">
                  <span>{isSelected ? "Open" : "Pull Tome"}</span>
                  <BookOpen className="w-3 h-3" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Book Open Reader */}
        <AnimatePresence mode="wait">
          {selectedBook !== null && (
            <motion.div
              key={selectedBook}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-6 rounded-2xl bg-white border border-[#D5C6B0] shadow-sm relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#EAE1D2] gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: libraryTomes[selectedBook].spineColor }}
                  >
                    §
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A5A36]">
                      {libraryTomes[selectedBook].callNumber} // {libraryTomes[selectedBook].tag}
                    </span>
                    <h4 className="text-lg font-serif font-bold text-[#2A2621]">
                      {libraryTomes[selectedBook].title}
                    </h4>
                  </div>
                </div>

                <span className="text-xs font-mono text-[#6E685C] bg-[#FAF6EE] px-3 py-1 rounded-full border border-[#EDE2D0] self-start sm:self-auto">
                  Topic Interest
                </span>
              </div>

              <div className="py-4 space-y-3">
                <blockquote className="text-xs text-[#8A5A36] italic font-serif bg-[#FAF5EC] p-3 rounded-lg border border-[#EDE2D0]">
                  &ldquo;{libraryTomes[selectedBook].quote}&rdquo;
                </blockquote>
                <p className="text-xs text-[#4A453C] leading-relaxed">
                  {libraryTomes[selectedBook].synopsis}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Navigation Out to Courtyard */}
      <div className="p-6 rounded-2xl bg-[#FAF7F0] border border-[#D5C6B0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={onBackToHall}
          className="px-4 py-2 text-xs font-mono rounded-xl bg-white border border-[#D5CEC2] hover:border-[#8A5A36] text-[#2A2621] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>← Back to Grand Hall</span>
        </button>

        <button
          onClick={onGoToCourtyard}
          className="px-5 py-2.5 text-xs font-serif font-bold rounded-xl bg-[#2A2621] text-white hover:bg-[#444] flex items-center gap-2 transition-all cursor-pointer shadow-sm"
        >
          <span>Walk into Sunlit Courtyard & Station →</span>
        </button>
      </div>

    </div>
  );
}
