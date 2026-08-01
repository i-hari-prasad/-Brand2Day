"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for demo purposes
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "url(#liquid-transition)" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] bg-[#05070D] flex items-center justify-center noise-overlay"
        >
          {/* SVG Filter for Liquid Transition */}
          <svg className="hidden">
            <defs>
              <filter id="liquid-transition">
                <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>

          {/* Animated Logo Build-in */}
          <div className="flex flex-col items-center group">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative"
            >
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white uppercase relative z-10">
                BRAND
                <span className="text-[var(--color-electric-blue)] relative inline-block mx-1">
                  2
                  {/* Glowing infinity/arrow motif implied behind the 2 */}
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 0.4, scale: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="absolute inset-0 bg-[var(--color-electric-blue)] blur-[20px] rounded-full z-[-1]"
                  />
                </span>
                DAY
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.8, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className="h-[2px] bg-gradient-to-r from-transparent via-[var(--color-electric-blue)] to-transparent mt-4"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
