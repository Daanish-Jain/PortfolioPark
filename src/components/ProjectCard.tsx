"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, CheckCircle, AlertTriangle, Layers } from "lucide-react";
import { Github } from "@/components/SocialIcons";

export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  overview: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  challenges: string;
  githubUrl: string;
  demoUrl: string;
}

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Interactive Card */}
      <motion.div
        className="group relative bg-card-bg/60 border border-zinc-800/80 rounded-2xl overflow-hidden cursor-pointer hover:border-electric-blue/40 transition-all duration-300 flex flex-col justify-between"
        whileHover={{ 
          y: -8,
          boxShadow: "0 10px 30px -15px rgba(59, 130, 246, 0.3)"
        }}
        onClick={() => setIsOpen(true)}
      >
        <div>
          {/* Project Image Panel */}
          <div className="relative aspect-video w-full overflow-hidden bg-zinc-950 border-b border-zinc-800">
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent z-10" />
            
            {/* Actual image or premium CSS graphic */}
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url('${project.image}')` }}
            />

            {/* Glowing Tag */}
            <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-zinc-900/90 border border-zinc-700/50 backdrop-blur-md rounded-full text-xs font-mono text-electric-blue">
              {project.subtitle}
            </div>
          </div>

          {/* Project Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-electric-blue transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 line-clamp-3 mb-6 leading-relaxed">
              {project.overview}
            </p>
          </div>
        </div>

        <div className="px-6 pb-6">
          {/* Tech Stack Pills (Limit to 4 on main card) */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.slice(0, 4).map((tech) => (
              <span 
                key={tech} 
                className="text-[11px] font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[11px] font-mono bg-zinc-900/50 border border-zinc-850 px-2 py-0.5 rounded text-zinc-500">
                +{project.techStack.length - 4} more
              </span>
            )}
          </div>

          {/* Quick Action Footer */}
          <div className="flex items-center justify-between text-xs text-zinc-500 font-mono pt-4 border-t border-zinc-800/60">
            <span>Learn More →</span>
            <div className="flex gap-3">
              <span className="hover:text-white" onClick={(e) => e.stopPropagation()}>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                </a>
              </span>
              <span className="hover:text-white" onClick={(e) => e.stopPropagation()}>
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Expanded Modal Overlay (ATS/Recruiter Friendly Detail View) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-zinc-950/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[85vh] flex flex-col"
            >
              {/* Header Image Panel */}
              <div className="relative aspect-video w-full max-h-[260px] overflow-hidden bg-zinc-950 border-b border-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent z-10" />
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 z-20 p-2 bg-zinc-950/80 hover:bg-zinc-800/80 border border-zinc-800 text-zinc-400 hover:text-white rounded-full transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Hero Titles */}
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="px-2.5 py-0.5 bg-electric-blue/25 border border-electric-blue/40 rounded text-xs font-mono text-electric-blue mb-2 inline-block">
                    {project.subtitle}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Scrollable details */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1">
                {/* Intro Overview */}
                <div>
                  <p className="text-zinc-300 leading-relaxed text-base">
                    {project.overview}
                  </p>
                </div>

                {/* Problem vs Solution split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-zinc-950/50 border border-zinc-800/60 p-5 rounded-xl">
                    <h4 className="text-sm font-mono text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> The Problem
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <div className="bg-zinc-950/50 border border-zinc-800/60 p-5 rounded-xl">
                    <h4 className="text-sm font-mono text-emerald-green uppercase tracking-wider mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" /> The Solution
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Details */}
                <div>
                  <h4 className="text-sm font-mono text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4" /> Tech Stack Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-xs font-mono bg-zinc-950 border border-zinc-850 px-3 py-1 rounded text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-sm font-mono text-zinc-400 uppercase tracking-wider mb-3">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-electric-blue mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Challenges & Learnings */}
                <div className="border-t border-zinc-800/80 pt-6">
                  <h4 className="text-sm font-mono text-zinc-400 uppercase tracking-wider mb-3">
                    Engineering Challenges & Learnings
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
              </div>

              {/* Sticky Footer CTA */}
              <div className="bg-zinc-950 p-4 px-6 md:px-8 border-t border-zinc-800/80 flex items-center justify-between">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-sm font-mono text-white rounded-lg transition-all"
                >
                  <Github className="w-4 h-4" /> GitHub Repository
                </a>
                <a 
                  href={project.demoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-electric-blue hover:bg-electric-blue/90 text-sm font-mono text-white rounded-lg shadow-lg shadow-blue-500/20 transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
