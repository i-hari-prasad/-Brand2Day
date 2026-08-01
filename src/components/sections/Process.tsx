"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Camera, Aperture, Activity, ScanFace } from "lucide-react"; 

const STEPS = [
  {
    num: "01",
    title: "Discover",
    subtitle: "Research & Strategy",
    desc: "We deep-dive into your market, audience, and competition to uncover the exact growth levers no one else is pulling.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop",
    tags: ["Audit", "Research", "Positioning"],
  },
  {
    num: "02",
    title: "Craft",
    subtitle: "Brand & Creative",
    desc: "Our creative team engineers a visual identity, narrative, and content system built to stop thumbs and capture hearts.",
    image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?q=80&w=600&auto=format&fit=crop",
    tags: ["Identity", "Content", "Storytelling"],
  },
  {
    num: "03",
    title: "Launch",
    subtitle: "Campaigns & Channels",
    desc: "We deploy precision-targeted campaigns across every channel — paid, organic, social, and email — built to convert.",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=600&auto=format&fit=crop",
    tags: ["Paid Ads", "SEO", "Email", "Social"],
  },
  {
    num: "04",
    title: "Scale",
    subtitle: "Optimise & Grow",
    desc: "Real-time data loops drive continuous optimisation. We don't just launch — we compound your growth every single week.",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=600&auto=format&fit=crop",
    tags: ["Analytics", "CRO", "Retention"],
  },
];

const STATS = [
  { val: "6+", label: "Clients", icon: Camera },
  { val: "6 Lakh+", label: "Revenue Driven", icon: Aperture },
  { val: "4.8x", label: "Avg ROAS", icon: Activity },
  { val: "98%", label: "Client Retention", icon: ScanFace },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const contentRef = useRef<HTMLDivElement>(null);
  const contentInView = useInView(contentRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden border-t border-white/5 bg-[#030509]">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/hari-bg.jpeg"
          alt="Process Background"
          fill
          className="object-cover opacity-40 mix-blend-screen"
        />
        {/* Deep blue overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030509] via-transparent to-[#030509]" />
        <div className="absolute inset-0 bg-[var(--color-electric-blue)] opacity-[0.03] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div ref={headerRef} className="mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest">
              How We Work
            </span>
            <div className="h-[1px] w-12 bg-[var(--color-electric-blue)]/40" />
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white uppercase leading-[1.1]"
            >
              A Proven System<br />
              That <span className="text-[var(--color-electric-blue)]">Delivers.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white/60 text-sm leading-relaxed max-w-sm lg:text-right"
            >
              Four disciplined phases. Zero guesswork.<br className="hidden md:block" />
              Every engagement follows the same<br className="hidden md:block" />
              battle-tested playbook.
            </motion.p>
          </div>
        </div>

        {/* TIMELINE & CARDS */}
        <div ref={contentRef} className="relative mb-24">
          
          {/* Horizontal Timeline Line (Desktop Only) */}
          <div className="hidden lg:flex absolute -top-8 left-0 w-full items-center justify-around z-10 px-8">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={contentInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{ originX: "left" }}
              className="absolute left-8 right-8 h-[1px] bg-[var(--color-electric-blue)]/30 z-0"
            />
            {STEPS.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0 }}
                animate={contentInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + (i * 0.2) }}
                className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[#030509] border border-[var(--color-electric-blue)]/60 shadow-[0_0_20px_rgba(29,78,216,0.25)]"
              >
                <span className="text-white text-sm font-bold">{step.num}</span>
              </motion.div>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 lg:pt-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 50 }}
                animate={contentInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden flex flex-col group hover:border-[var(--color-electric-blue)]/50 transition-colors duration-500 hover:shadow-[0_0_30px_rgba(29,78,216,0.1)]"
              >
                {/* Mobile Fallback Number */}
                <div className="absolute top-4 right-4 lg:hidden flex items-center justify-center w-8 h-8 rounded-full border border-[var(--color-electric-blue)]/30 bg-black/80 z-20">
                  <span className="text-white text-xs font-bold">{step.num}</span>
                </div>

                {/* Card Image */}
                <div className="relative w-full h-48 overflow-hidden border-b border-white/5">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover opacity-50 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  
                  {/* Title overlay on image */}
                  <div className="absolute bottom-4 left-6 right-6">
                     <h4 className="text-[var(--color-electric-blue)] text-xl font-bold tracking-widest uppercase drop-shadow-md">
                        {step.title}
                     </h4>
                     <p className="text-white/80 text-[0.65rem] font-bold tracking-widest uppercase">
                        {step.subtitle}
                     </p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-white/50 text-xs leading-relaxed flex-1 mb-6">
                    {step.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[0.55rem] font-bold uppercase tracking-widest px-2 py-1 rounded-full border border-white/10 text-white/40 group-hover:border-[var(--color-electric-blue)]/30 group-hover:text-white/80 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={contentInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative rounded-2xl border border-white/10 bg-[#030509]/60 backdrop-blur-xl p-8 lg:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/10">
            {STATS.map((stat, i) => (
              <div key={i} className="flex items-center gap-5 lg:px-10 first:lg:pl-0">
                <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden bg-black border border-white/5 group hover:border-[var(--color-electric-blue)]/30 transition-colors">
                  <div className="absolute inset-0 bg-[var(--color-electric-blue)] opacity-[0.05] group-hover:opacity-20 transition-opacity" />
                  <stat.icon size={22} className="text-white/60 group-hover:text-[var(--color-electric-blue)] transition-colors" />
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-1 font-sans">
                    {stat.val}
                  </div>
                  <div className="text-[var(--color-electric-blue)] text-[0.65rem] font-bold tracking-widest uppercase">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
