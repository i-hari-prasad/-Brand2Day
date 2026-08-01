"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";

// Individual word that masks-reveals from below
function MaskLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%" }}
        animate={inView ? { y: 0 } : {}}
        transition={{ duration: 1.1, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-48 bg-[#050505] relative z-10 border-t border-white/5 overflow-hidden noise-overlay"
    >
      {/* Animated radial glow that pulses */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-[radial-gradient(circle,_var(--color-electric-blue)_0%,_transparent_70%)] blur-[100px] pointer-events-none"
      />

      {/* Corner accent lines */}
      {[
        "top-8 left-8 border-t border-l",
        "top-8 right-8 border-t border-r",
        "bottom-8 left-8 border-b border-l",
        "bottom-8 right-8 border-b border-r",
      ].map((pos, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 0.3, scale: 1 } : {}}
          transition={{ delay: 0.3 + i * 0.07, duration: 0.6 }}
          className={`absolute ${pos} w-8 h-8 border-white/20`}
        />
      ))}

      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center">

          {/* Overline */}
          <MaskLine delay={0} className="mb-6">
            <p className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              Ready To Scale?
            </p>
          </MaskLine>

          {/* Headline — two lines, staggered */}
          <MaskLine delay={0.1} className="mb-2">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white uppercase leading-[1.05]">
              Let&apos;s Build
            </h2>
          </MaskLine>
          <MaskLine delay={0.18} className="mb-2">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white uppercase leading-[1.05]">
              Something
            </h2>
          </MaskLine>
          <MaskLine delay={0.26} className="mb-12">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase leading-[1.05] text-[var(--color-electric-blue)] drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]">
              Remarkable.
            </h2>
          </MaskLine>

          {/* CTA button — fades + slides up after headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <Magnetic strength={20}>
              <button
                onClick={() => window.dispatchEvent(new Event("openBookingModal"))}
                className="group relative flex items-center justify-center gap-4 bg-[var(--color-electric-blue)] text-white px-10 py-6 rounded-sm text-sm md:text-base font-bold uppercase tracking-widest overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_60px_rgba(59,130,246,0.7)] transition-shadow duration-500"
              >
                {/* Hover background sweep */}
                <motion.span
                  initial={{ x: "-100%", skewX: "-15deg" }}
                  whileHover={{ x: "200%" }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0 w-1/2 bg-white/20 pointer-events-none"
                />
                <span className="relative z-10 flex items-center gap-4">
                  Book Your Discovery Call
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-2 transition-transform duration-300"
                  />
                </span>
              </button>
            </Magnetic>
          </motion.div>

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 text-white/30 text-xs uppercase tracking-widest font-bold"
          >
            Free 30-min discovery call · No commitment
          </motion.p>
        </div>
      </div>
    </section>
  );
}
