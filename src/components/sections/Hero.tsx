"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { BookingModal } from "@/components/ui/BookingModal";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { TextScramble } from "@/components/ui/TextScramble";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 z-10"
    >
      <span className="text-[0.6rem] uppercase tracking-[0.3em] font-bold">Scroll</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={16} />
      </motion.div>
    </motion.div>
  );
}


// Word mask reveal
function MaskWord({ word, delay, highlight }: { word: string; delay: number; highlight?: boolean }) {
  return (
    <span className="inline-flex overflow-hidden mr-4 mb-2">
      <motion.span
        initial={{ y: "110%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 1, delay, ease: [0.76, 0, 0.24, 1] }}
        className={`inline-block ${highlight ? "text-[var(--color-electric-blue)] drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" : ""}`}
      >
        {word}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener("openBookingModal", handleOpenModal);
    gsap.registerPlugin(ScrollTrigger);
    return () => window.removeEventListener("openBookingModal", handleOpenModal);
  }, []);

  const words = ["We", "Shape", "Brands", "That"];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning.";
    if (hour < 18) return "Good afternoon.";
    return "Good evening.";
  };

  return (
    <>
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden noise-overlay"
      >
        {/* Particle Background */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <ParticleBackground />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_black_90%)] pointer-events-none" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col items-center text-center mt-20">
          
          <div className="overflow-hidden mb-8">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="text-white text-xs md:text-sm font-bold tracking-[0.4em] uppercase"
            >
              {getGreeting()} Welcome to the future of brands.
            </motion.p>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] font-bold uppercase tracking-tighter text-white flex flex-wrap justify-center mb-10 max-w-6xl mx-auto drop-shadow-2xl">
            {words.map((w, i) => (
              <MaskWord key={i} word={w} delay={0.2 + i * 0.1} />
            ))}
            <MaskWord word="Orbit." delay={0.6} highlight />
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="mb-14"
          >
            <TextScramble
              text="WE BUILD BRAND WORLDS THAT ORBIT CULTURE, SPARK ATTENTION, AND TURN MOMENTUM INTO GROWTH."
              delay={1000}
              duration={1800}
              className="text-white/80 text-sm md:text-base max-w-2xl leading-relaxed font-mono tracking-[0.2em] block mx-auto drop-shadow-md"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="group relative overflow-hidden bg-[var(--color-electric-blue)] text-white px-10 py-5 rounded-full text-sm uppercase tracking-widest font-bold shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all duration-300 hover:scale-[1.05]"
            >
              <span className="relative z-10 flex items-center gap-4">
                Start a Project
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              
              {/* Liquid Hover Effect */}
              <motion.div
                initial={{ y: "100%" }}
                whileHover={{ y: "-10%" }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-[-20%] bg-gradient-to-t from-[var(--color-electric-blue-light)] to-[#1E3A8A] z-0 rounded-[50%_50%_0_0]"
                style={{ filter: "url(#liquid-filter)" }}
              />
            </button>
            <a
              href="#work"
              className="underline-draw text-white hover:text-[var(--color-electric-blue)] text-xs uppercase tracking-[0.28em] font-bold transition-colors duration-300 drop-shadow-md"
            >
              See Our Work
            </a>
          </motion.div>
        </div>

        <ScrollIndicator />
        
        {/* SVG filter for the CTA liquid effect */}
        <svg className="hidden">
          <defs>
            <filter id="liquid-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.01 0.05" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
      </section>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
