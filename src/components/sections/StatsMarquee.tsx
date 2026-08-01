"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, animate } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";

function Counter({
  from,
  to,
  duration,
  suffix,
}: {
  from: number;
  to: number;
  duration: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(from, to, {
        duration,
        ease: [0.76, 0, 0.24, 1],
        onUpdate: (value) => {
          if (ref.current) ref.current.textContent = Math.round(value).toString() + suffix;
        },
      });
      return controls.stop;
    }
  }, [inView, from, to, duration, suffix]);

  return (
    <span ref={ref}>
      {from}
      {suffix}
    </span>
  );
}

const marqueeItems = [
  "Brand Strategy",
  "·",
  "Content Creation",
  "·",
  "Growth Marketing",
  "·",
  "Digital Experience",
  "·",
  "Creator Partnerships",
  "·",
  "Performance Ads",
  "·",
  "SEO & Analytics",
  "·",
  "Email Automation",
  "·",
];

function MarqueeRow({ direction = "left", dim = false }: { direction?: "left" | "right"; dim?: boolean }) {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden">
      <div className={`marquee-track marquee-track--${direction} flex items-center gap-10 py-3`}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`flex-shrink-0 whitespace-nowrap font-bold uppercase tracking-widest transition-colors duration-300 ${
              item === "·"
                ? "text-[var(--color-electric-blue)] text-lg"
                : dim
                ? "text-white/15 text-[0.65rem] hover:text-white/35"
                : "text-white/25 text-[0.65rem] hover:text-white/50"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StatsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (bgGlowRef.current && sectionRef.current) {
      gsap.to(bgGlowRef.current, {
        y: 160,
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-[#050505] border-t border-white/5 overflow-hidden"
    >
      {/* Glow orb — parallaxed by GSAP */}
      <div
        ref={bgGlowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[110vw] bg-[radial-gradient(ellipse_at_center,_var(--color-electric-blue)_0%,_transparent_55%)] opacity-[0.07] pointer-events-none blur-[100px]"
      />

      {/* Top marquee */}
      <div className="border-b border-white/5">
        <MarqueeRow direction="left" />
      </div>

      {/* Main content */}
      <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* ── Stats ── */}
          <div className="grid grid-cols-2 gap-6 md:gap-8">
            {[
              { value: 150, label: "Brands Grown", suffix: "+", delay: 0 },
              { value: 45, label: "Awards Won", suffix: "", delay: 0.1 },
              { value: 12, label: "Global Markets", suffix: "", delay: 0.2 },
              { value: 98, label: "Client Retention", suffix: "%", delay: 0.3 },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, delay: stat.delay, ease: [0.76, 0, 0.24, 1] }}
                className="group"
              >
                {/* Animated underline accent */}
                <div className="relative mb-3 inline-block">
                  <div className="text-5xl md:text-6xl font-bold tracking-tighter text-white tabular-nums">
                    <Counter from={0} to={stat.value} duration={2 + i * 0.2} suffix={stat.suffix} />
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 + stat.delay, ease: [0.76, 0, 0.24, 1] }}
                    style={{ originX: "left" }}
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-[var(--color-electric-blue)] to-transparent"
                  />
                </div>
                <div className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Quote ── */}
          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="relative pl-0 lg:pl-10 border-l-0 lg:border-l border-white/8"
          >
            <Quote size={40} className="text-[var(--color-electric-blue)]/20 mb-4" />

            <p className="text-2xl md:text-3xl text-white/80 font-medium leading-relaxed tracking-tight mb-8">
              They don't just execute campaigns; they architect entire growth
              ecosystems. Our brand presence completely transformed within months.
            </p>

            <div className="flex items-center gap-4">
              {/* Avatar with animated border */}
              <div className="relative w-12 h-12 rounded-full animated-border flex items-center justify-center text-sm font-bold text-white/60 bg-[#0a0a0a]">
                ER
              </div>
              <div>
                <h4 className="text-white font-bold tracking-wider uppercase text-sm">Elena Rostova</h4>
                <p className="text-white/35 text-xs font-bold uppercase tracking-widest">CEO, Nexus Tech</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee — reversed */}
      <div className="border-t border-white/5">
        <MarqueeRow direction="right" dim />
      </div>
    </section>
  );
}
