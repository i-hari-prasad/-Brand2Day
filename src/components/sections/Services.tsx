"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Target,
  Clapperboard,
  MonitorSmartphone,
  TrendingUp,
  Users,
  Mail,
  BarChart2,
  Search,
  Zap,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const capabilities = [
  {
    num: "01",
    icon: Target,
    title: "Brand Strategy",
    description:
      "We define your brand purpose, positioning and identity to create a strong foundation for sustainable growth and market dominance.",
    tags: ["Identity", "Positioning", "Messaging"],
    image: "/images/hero-bg.png",
    imageAlt: "Brand strategy",
    accentColor: "from-violet-500/20",
  },
  {
    num: "02",
    icon: Clapperboard,
    title: "Content Production",
    description:
      "We create visual stories that captivate your audience and bring your brand to life across every platform.",
    tags: ["Video", "Photography", "Copy"],
    image: "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Content production studio",
    accentColor: "from-rose-500/20",
  },
  {
    num: "03",
    icon: MonitorSmartphone,
    title: "Digital Experience",
    description:
      "Beautiful, functional, conversion-driven websites and apps built for performance.",
    tags: ["Web", "App", "UX/UI"],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Digital design on screen",
    accentColor: "from-cyan-500/20",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Growth Marketing",
    description:
      "Data-driven campaigns across paid, organic, and owned channels that deliver measurable ROI and sustained growth.",
    tags: ["PPC", "SEO", "CRO", "Analytics"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Marketing analytics dashboard",
    accentColor: "from-emerald-500/20",
  },
  {
    num: "05",
    icon: Users,
    title: "Creator Partnerships",
    description:
      "We connect brands with the right creators to build authentic influence and long-term impact.",
    tags: ["Influencer", "UGC", "Collab"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Creator collaboration",
    accentColor: "from-amber-500/20",
  },
  {
    num: "06",
    icon: Mail,
    title: "Email & Automation",
    description:
      "High-converting email sequences and marketing automation flows that nurture leads into loyal customers.",
    tags: ["Flows", "Drip", "Retention"],
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Email marketing automation",
    accentColor: "from-blue-500/20",
  },
];

/* ─────────────────────────────────────────────
   INDIVIDUAL SERVICE FLIP CARD
───────────────────────────────────────────── */
function ServiceCard({
  cap,
  index,
}: {
  cap: (typeof capabilities)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [flipped, setFlipped] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mouse tracking for 3D tilt and spotlight glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), { stiffness: 150, damping: 20 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setFlipped(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
      className="perspective-1200 h-[450px] group cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setFlipped(!flipped)}
    >
      {/* 3D Tilt Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ scale: flipped ? 1.05 : 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-full h-full rounded-[2rem]"
      >
        {/* Flip Container */}
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full rounded-[2rem] shadow-2xl"
        >
          {/* ── Front Face ── */}
          <div className="absolute inset-0 backface-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#111] to-[#050505] overflow-hidden flex flex-col transition-colors group-hover:border-[var(--color-electric-blue)]/50">
            {/* Dynamic Spotlight Glow */}
            <motion.div
              className="absolute left-1/2 top-1/2 pointer-events-none z-0 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                width: 300,
                height: 300,
                background: "rgba(59,130,246,0.3)",
                x: useTransform(mouseX, (v) => v - 150),
                y: useTransform(mouseY, (v) => v - 150),
              }}
            />

            {/* Image area */}
            <div className="relative h-56 overflow-hidden flex-shrink-0 rounded-t-[2rem]">
              <Image
                src={cap.image}
                alt={cap.imageAlt}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:-rotate-2"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-transparent" />
              <motion.div
                animate={{ opacity: flipped ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                className={`absolute inset-0 bg-gradient-to-b ${cap.accentColor} to-transparent pointer-events-none`}
              />

              <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
                <span className="text-white/80 text-[0.65rem] font-bold tracking-widest">{cap.num}</span>
              </div>

              {/* Floating Icon */}
              <div className="absolute -bottom-6 left-6 z-10 w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 backdrop-blur-md bg-black/60 border-white/20 group-hover:bg-[var(--color-electric-blue)]/20 group-hover:border-[var(--color-electric-blue)]/60 group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                <cap.icon
                  size={26}
                  strokeWidth={1.5}
                  className="transition-colors duration-500 text-white/80 group-hover:text-[var(--color-electric-blue)]"
                />
              </div>
            </div>

            {/* Content area */}
            <div className="flex flex-col flex-grow p-8 pt-10 relative z-10">
              <h4 className="text-2xl font-bold tracking-wide mb-3 text-white group-hover:text-[var(--color-electric-blue)] transition-colors">
                {cap.title}
              </h4>
              <p className="text-sm leading-relaxed mb-6 flex-grow text-white/50 group-hover:text-white/70 transition-colors">
                {cap.description}
              </p>
              
              <div className="mt-auto flex items-center justify-between">
                <div className="relative flex items-center text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest overflow-hidden h-5 w-32">
                  <span className="absolute transform translate-y-0 group-hover:-translate-y-full transition-transform duration-300">Read More</span>
                  <span className="absolute transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">Click to flip</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[var(--color-electric-blue)] group-hover:text-white transition-all text-white/30 transform group-hover:rotate-45 shadow-[0_0_10px_rgba(59,130,246,0)] group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          </div>

          {/* ── Back Face ── */}
          <div
            className="absolute inset-0 backface-hidden rounded-[2rem] border border-[var(--color-electric-blue)]/40 bg-gradient-to-br from-[#0A0F1E] to-[#050505] p-8 flex flex-col justify-center shadow-[0_0_50px_rgba(59,130,246,0.15)_inset]"
            style={{ transform: "rotateY(180deg)" }}
          >
            {/* Animated particles background on back face */}
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none">
              {mounted && [...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -100],
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut",
                  }}
                  className="absolute w-1 h-1 bg-[var(--color-electric-blue)] rounded-full blur-[1px]"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    bottom: `${10 + Math.random() * 20}%`,
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-12 h-12 rounded-full bg-[var(--color-electric-blue)]/20 border border-[var(--color-electric-blue)]/40 flex items-center justify-center mb-6 text-[var(--color-electric-blue)]">
                <cap.icon size={24} />
              </div>
              
              <h4 className="text-xl font-bold tracking-wide text-white mb-6">
                Deliverables
              </h4>
              
              <ul className="space-y-4 flex-grow">
                {cap.tags.map((tag, i) => (
                  <motion.li
                    key={tag}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: flipped ? 1 : 0, x: flipped ? 0 : -20 }}
                    transition={{ duration: 0.4, delay: flipped ? 0.3 + i * 0.1 : 0 }}
                    className="flex items-center gap-4 group/item"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--color-electric-blue)]/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-[var(--color-electric-blue)] group-hover/item:shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-electric-blue)] group-hover/item:bg-white transition-colors" />
                    </div>
                    <span className="text-white/80 text-sm font-medium group-hover/item:text-white transition-colors group-hover/item:translate-x-1 duration-300 transform">{tag}</span>
                  </motion.li>
                ))}
              </ul>
              
              <button className="w-full py-4 mt-6 rounded-xl bg-gradient-to-r from-[var(--color-electric-blue)]/20 to-transparent text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest border border-[var(--color-electric-blue)]/40 hover:from-[var(--color-electric-blue)] hover:to-blue-600 hover:text-white transition-all overflow-hidden relative group/btn">
                <span className="relative z-10">Start Project</span>
                <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   FEATURED HERO BANNER
───────────────────────────────────────────── */
function FeaturedBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const services = [
    { icon: Search, label: "SEO", desc: "Rank #1" },
    { icon: BarChart2, label: "Analytics", desc: "Data-driven" },
    { icon: Mail, label: "Email", desc: "Automate" },
    { icon: TrendingUp, label: "Paid Ads", desc: "High ROAS" },
    { icon: Users, label: "Influencer", desc: "Authentic" },
    { icon: MonitorSmartphone, label: "Web Dev", desc: "Convert" },
  ];

  const results = [
    "4.8× avg ROAS",
    "150+ brands scaled",
    "$12M revenue driven",
    "98% client retention",
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="relative rounded-3xl overflow-hidden border border-white/10 mb-5"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hari-bg.jpeg"
          alt="Brand2Day Growth Partner"
          fill
          className="object-cover"
          priority
        />
        {/* Heavy dark overlay so content pops */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/60" />
        {/* Blue tint layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-deep-blue)]/30 via-transparent to-transparent" />
      </div>

      {/* Animated pulsing orb */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-[var(--color-electric-blue)] blur-[100px] pointer-events-none"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-0">

        {/* Left text — 2 cols */}
        <div className="lg:col-span-2 p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <motion.div
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-[var(--color-electric-blue)] shadow-[0_0_10px_rgba(59,130,246,1)]"
              />
              <span className="text-[var(--color-electric-blue)] text-[0.65rem] font-bold uppercase tracking-widest">
                Full-Service Growth Partner
              </span>
            </div>

            <div className="overflow-hidden mb-2">
              <motion.h3
                initial={{ y: "110%" }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
                className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight leading-tight"
              >
                Everything You Need
              </motion.h3>
            </div>
            <div className="overflow-hidden mb-5">
              <motion.h3
                initial={{ y: "110%" }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.22, ease: [0.76, 0, 0.24, 1] }}
                className="text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight text-[var(--color-electric-blue)] drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]"
              >
                To Scale.
              </motion.h3>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-white/55 text-sm leading-relaxed mb-6"
            >
              From brand foundations to performance campaigns — we handle the full
              growth stack so you can focus on what matters.
            </motion.p>

            {/* Result pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.65, duration: 0.8 }}
              className="flex flex-col gap-2"
            >
              {results.map((r, i) => (
                <motion.div
                  key={r}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 size={13} className="text-[var(--color-electric-blue)] flex-shrink-0" />
                  <span className="text-white/60 text-xs font-medium">{r}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.6 }}
            href="#contact"
            className="group inline-flex items-center gap-3 mt-8 bg-[var(--color-electric-blue)] text-white px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-widest w-fit hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] transition-all duration-300"
          >
            Get Started
            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
          </motion.a>
        </div>

        {/* Divider */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="w-[1px] h-4/5 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        </div>

        {/* Right icon grid — 2 cols */}
        <div className="lg:col-span-2 p-8 md:p-10 flex items-center">
          <div className="grid grid-cols-3 gap-3 w-full">
            {services.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.75, y: 20 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/[0.05] border border-white/8 hover:border-[var(--color-electric-blue)]/45 hover:bg-[var(--color-electric-blue)]/8 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-400 cursor-default group/s"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/8 group-hover/s:border-[var(--color-electric-blue)]/30 flex items-center justify-center transition-all duration-300">
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className="text-white/50 group-hover/s:text-[var(--color-electric-blue)] transition-colors duration-300"
                  />
                </div>
                <span className="text-white/60 text-[0.6rem] font-bold uppercase tracking-wider group-hover/s:text-white/80 transition-colors text-center">
                  {label}
                </span>
                <span className="text-white/25 text-[0.55rem] group-hover/s:text-[var(--color-electric-blue)]/60 transition-colors">
                  {desc}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SECTION
───────────────────────────────────────────── */
export function Services() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="capabilities"
      className="py-24 md:py-32 bg-black border-t border-white/5 relative z-10 overflow-hidden"
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Section header */}
      <div ref={headerRef} className="container mx-auto px-6 md:px-12 text-center mb-14 relative z-10">
        <div className="overflow-hidden mb-3">
          <motion.p
            initial={{ y: "110%" }}
            animate={headerInView ? { y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]"
          >
            What We Do
          </motion.p>
        </div>
        <div className="overflow-hidden">
          <motion.h3
            initial={{ y: "110%" }}
            animate={headerInView ? { y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase"
          >
            Our Capabilities
          </motion.h3>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Featured banner with background image */}
        <FeaturedBanner />

        {/* Bento card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((cap, i) => (
            <ServiceCard key={i} cap={cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
