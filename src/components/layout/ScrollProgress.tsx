"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const sections = [
  { id: "hero", label: "Home" },
  { id: "capabilities", label: "Capabilities" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      // Find the current active section based on scroll position
      let current = "hero";
      let minDistance = window.innerHeight * 2;

      // Because some sections might not have IDs matching exactly or are missing, we can estimate via scroll progress
      // But let's try to query them
      sections.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const distance = Math.abs(rect.top);
          if (rect.top <= window.innerHeight / 2 && distance < minDistance) {
            minDistance = distance;
            current = id;
          }
        }
      });
      
      // If we're at the very top, it's hero
      if (window.scrollY < 100) current = "hero";

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[9990] hidden md:flex flex-col items-center pointer-events-none">
      {/* Background track */}
      <div className="absolute top-2 bottom-2 w-[1px] bg-white/10" />
      
      {/* Active fill track */}
      <motion.div
        className="absolute top-2 w-[2px] bg-[var(--color-electric-blue)] shadow-[0_0_10px_rgba(59,130,246,0.8)] origin-top"
        style={{ scaleY, height: "calc(100% - 16px)" }}
      />

      {/* Nodes */}
      <div className="relative flex flex-col justify-between h-[300px]">
        {sections.map((section, index) => {
          const isActive = activeSection === section.id;
          return (
            <div key={section.id} className="relative group flex items-center justify-end">
              {/* Tooltip label */}
              <div
                className={`absolute right-6 px-2 py-1 rounded bg-black/60 border border-white/10 backdrop-blur-md text-white text-[0.6rem] font-bold uppercase tracking-widest transition-all duration-300 ${
                  isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
                }`}
              >
                {section.label}
              </div>

              {/* Node dot */}
              <div
                className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 z-10 bg-black ${
                  isActive
                    ? "border-[var(--color-electric-blue)] shadow-[0_0_15px_rgba(59,130,246,1)] scale-125"
                    : "border-white/30 scale-100"
                }`}
              >
                <div
                  className={`w-full h-full rounded-full transition-all duration-300 ${
                    isActive ? "bg-[var(--color-electric-blue)]" : "bg-transparent"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
