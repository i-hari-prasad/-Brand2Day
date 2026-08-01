"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    quote:
      "Brand2Day's influencer marketing completely transformed our outreach. The engagement and brand awareness we saw were beyond our expectations!",
    name: "Marketing Team",
    role: "La Pino'z Pizza",
    image: "/images/lapinoz-pizza-logo.jpg",
    index: "01",
  },
  {
    quote:
      "Their comprehensive digital marketing strategies drove significant footfall and online orders for us. A game-changing partnership!",
    name: "Management",
    role: "Burgafe",
    image: "/images/burgafe-logo.jpg",
    index: "02",
  },
  {
    quote:
      "The targeted digital marketing campaigns helped us increase our gym memberships significantly while building a stronger community.",
    name: "Founder",
    role: "Trendz Fitness",
    image: "/images/trendz-groups-logo.jpg",
    index: "03",
  },
  {
    quote:
      "Performance marketing and social media strategies from Brand2Day boosted our arena bookings faster than we thought possible.",
    name: "Operations",
    role: "Trendz Combat Arena",
    image: "/images/trendz-combat-logo.jpg",
    index: "04",
  },
  {
    quote:
      "Optimizing our digital presence resulted in a steady stream of local leads and patient bookings. Highly professional team.",
    name: "Director",
    role: "Trendz Physiotherapy",
    image: "/images/trendz-groups-logo.jpg",
    index: "05",
  },
  {
    quote:
      "Outstanding video editing that truly captured the essence of my athletic journey. The content is dynamic and high-energy!",
    name: "Nithyashree",
    role: "Athlete",
    image: "/images/nithyashree-photo.jpg",
    index: "06",
  },
];

function TiltCard({
  t,
  cardIndex,
}: {
  t: (typeof testimonials)[0];
  cardIndex: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-80px" });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);
  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{
        duration: 0.9,
        delay: cardIndex * 0.15,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
        className="bg-foreground text-background p-8 md:p-10 rounded-3xl cursor-default relative overflow-hidden group"
      >
        {/* Dynamic spotlight that follows the mouse */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${glowX.get()} ${glowY.get()}, rgba(59,130,246,0.15), transparent 60%)`,
          }}
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        />

        {/* Shine gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-3xl"
          style={{ transform: "translateZ(1px)" }}
        />

        <div style={{ transform: "translateZ(40px)" }} className="relative z-10">
          {/* Quote icon */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-1 text-[var(--color-electric-blue)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span className="text-background/20 text-xs font-bold tracking-widest">
              {t.index}
            </span>
          </div>

          <Quote size={28} className="text-background/20 mb-4" />

          <p className="text-xl md:text-2xl font-medium tracking-tight mb-8 leading-snug">
            "{t.quote}"
          </p>

          <div className="flex items-center gap-4 pt-6 border-t border-background/10">
            {(t as any).image ? (
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--color-electric-blue)] shadow-[0_0_15px_rgba(59,130,246,0.3)] shrink-0">
                <Image src={(t as any).image} alt={t.role} width={48} height={48} className="object-cover w-full h-full" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-background/10 border border-background/20 flex items-center justify-center text-sm font-bold text-background/50 shrink-0">
                {t.name[0]}
              </div>
            )}
            <div>
              <p className="font-bold text-sm uppercase tracking-wider">{t.name}</p>
              <p className="text-background/50 text-xs">{t.role}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Testimonials() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden perspective-1000">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Header */}
      <div ref={headerRef} className="container mx-auto px-6 md:px-12 text-center mb-16">
        <div className="overflow-hidden mb-4">
          <motion.h2
            initial={{ y: "110%" }}
            animate={headerInView ? { y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="text-sm font-bold uppercase tracking-widest text-foreground/50"
          >
            05 — Testimonials
          </motion.h2>
        </div>

        <div className="overflow-hidden">
          <motion.h3
            initial={{ y: "110%" }}
            animate={headerInView ? { y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="text-5xl md:text-7xl font-bold tracking-tighter uppercase"
          >
            Client{" "}
            <span className="text-gradient-blue">Love</span>
          </motion.h3>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <TiltCard key={i} t={t} cardIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
