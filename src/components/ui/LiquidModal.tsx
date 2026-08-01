"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export interface ProjectData {
  id: number;
  title: string;
  category: string;
  year: string;
  result: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  color: string;
}

interface LiquidModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData | null;
}

export function LiquidModal({ isOpen, onClose, project }: LiquidModalProps) {
  const [sliderPos, setSliderPos] = useState(50);
  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="liquid-modal"
          initial={{ opacity: 0, filter: "url(#liquid-modal-filter)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "url(#liquid-modal-filter)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] bg-[#05070D] overflow-y-auto flex flex-col"
        >
          {/* Filter for Liquid Transition */}
          <svg className="hidden">
            <defs>
              <filter id="liquid-modal-filter">
                <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>

          {/* Header */}
          <div className="sticky top-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference text-white">
            <span className="text-sm font-bold uppercase tracking-widest">{project.title}</span>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative w-full h-[60vh] md:h-[80vh] flex-shrink-0">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] to-transparent" />
            <div className="absolute bottom-10 left-10 md:left-20">
              <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter text-white mb-4">
                {project.title}
              </h2>
              <div className="flex gap-3">
                {project.tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 rounded-full border border-white/20 text-xs uppercase tracking-widest text-white/80 backdrop-blur-md bg-black/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="container mx-auto px-6 md:px-12 py-20 flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold uppercase tracking-wide text-white mb-6">Challenge</h3>
                <p className="text-white/60 leading-relaxed mb-12">
                  {project.description} We needed to redefine the brand narrative from the ground up, creating a visual and strategic language that spoke directly to their core audience while outmaneuvering established competitors.
                </p>
                <h3 className="text-2xl font-bold uppercase tracking-wide text-white mb-6">Strategy</h3>
                <p className="text-white/60 leading-relaxed mb-12">
                  Our approach centered on a full-stack brand ecosystem. From deep customer research to high-fidelity creative production and data-driven growth loops, we deployed a unified strategy that drove immediate impact and long-term equity.
                </p>

                <h3 className="text-2xl font-bold uppercase tracking-wide text-white mb-6">Before / After</h3>
                <div 
                  className="relative w-full aspect-video rounded-xl overflow-hidden cursor-ew-resize group select-none"
                  onMouseMove={(e) => {
                    if (e.buttons !== 1) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pos = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                    setSliderPos(pos);
                  }}
                  onMouseDown={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pos = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                    setSliderPos(pos);
                  }}
                  onTouchMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pos = Math.max(0, Math.min(100, ((e.touches[0].clientX - rect.left) / rect.width) * 100));
                    setSliderPos(pos);
                  }}
                >
                  <Image src="/images/placeholder-02.svg" alt="Before" fill className="object-cover" draggable={false} />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded text-white text-xs font-bold uppercase tracking-widest border border-white/10">Before</div>
                  
                  <div 
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ width: `${sliderPos}%` }}
                  >
                    <div className="relative w-[100vw] sm:w-[50vw] h-full" style={{ width: 'calc(100% * (100 / ' + sliderPos + '))' }}>
                      <Image src={project.image} alt="After" fill className="object-cover object-left" draggable={false} />
                      <div className="absolute top-4 right-4 bg-[var(--color-electric-blue)]/50 backdrop-blur-md px-3 py-1 rounded text-white text-xs font-bold uppercase tracking-widest border border-[var(--color-electric-blue)]/50">After</div>
                    </div>
                  </div>
                  
                  {/* Slider Line */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_15px_rgba(0,0,0,0.5)] flex items-center justify-center transform -translate-x-1/2 pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                      <div className="w-1 h-4 bg-gray-300 rounded-full flex gap-1 items-center justify-center">
                        <div className="w-0.5 h-2 bg-gray-400"></div>
                        <div className="w-0.5 h-2 bg-gray-400"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 mb-8">
                  <span className="text-[var(--color-electric-blue)] text-sm font-bold uppercase tracking-widest block mb-2">Impact</span>
                  <div className="text-4xl font-bold text-white mb-2">{project.result}</div>
                  <p className="text-white/40 text-sm">Achieved within the first 90 days of campaign launch.</p>
                </div>
                
                <a href="#" className="flex items-center justify-center w-full py-4 bg-[var(--color-electric-blue)] text-white text-xs font-bold uppercase tracking-widest rounded shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-[1.02] transition-transform">
                  Visit Live Site
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
