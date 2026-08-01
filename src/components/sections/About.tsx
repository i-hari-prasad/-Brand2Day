"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Compass, Sparkles, Rocket } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Strategy first",
    desc: "We map the narrative, audience, and growth loop before we touch a single asset.",
  },
  {
    icon: Sparkles,
    title: "Craft that lands",
    desc: "Every visual, motion, and message is designed to feel unmistakably premium.",
  },
  {
    icon: Rocket,
    title: "Momentum built in",
    desc: "We launch with systems that scale, iterate, and compound over time.",
  },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative border-t border-white/5 bg-[#04070c] py-24 md:py-32 overflow-hidden"
    >
      <motion.div
        animate={inView ? { opacity: [0.08, 0.16, 0.08], scale: [1, 1.08, 1] } : { opacity: 0.08, scale: 1 }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.18),_transparent_70%)] pointer-events-none"
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-5 text-[0.65rem] font-bold uppercase tracking-[0.35em] text-[var(--color-electric-blue)]">
              01 — About
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-white leading-[0.96] mb-6">
              We build brands that move with momentum.
            </h2>
            <p className="max-w-xl text-sm md:text-base leading-8 text-white/50">
              Brand2Day is a modern growth studio for founders who need more than polish. We connect strategy, story, and performance into one disciplined system that feels unmistakably premium and scales with purpose.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-electric-blue)] px-6 py-3 text-xs font-bold uppercase tracking-[0.3em] text-white shadow-[0_0_25px_rgba(59,130,246,0.35)] transition-all duration-300 hover:translate-y-[-1px]"
              >
                Start a project
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#capabilities"
                className="text-xs font-bold uppercase tracking-[0.3em] text-white/45 transition-colors duration-300 hover:text-white"
              >
                Explore capabilities
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="grid gap-4"
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.15 + index * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] p-6 backdrop-blur-xl"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-electric-blue)]/25 bg-[var(--color-electric-blue)]/10 text-[var(--color-electric-blue)]">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold uppercase tracking-[0.2em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-7 text-white/45">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
