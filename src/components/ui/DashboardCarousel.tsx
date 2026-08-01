"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, MousePointer2, BarChart3, Globe2, Zap,
  Mail, Users, Search, Target, Tv2, Video,
  ChevronLeft, ChevronRight, ArrowUpRight,
} from "lucide-react";

/* ── shared mini components ─────────────────────── */
function LiveDot() {
  return (
    <motion.div
      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
      transition={{ duration: 1.6, repeat: Infinity }}
      className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
    />
  );
}

function TrendBadge({ value, up = true }: { value: string; up?: boolean }) {
  return (
    <span className={`text-[0.6rem] font-bold tracking-wider px-2 py-0.5 rounded-full ${
      up ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
    }`}>
      {up ? "↑" : "↓"} {value}
    </span>
  );
}

function Bar({ h, active, delay }: { h: number; active?: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      style={{ originY: "bottom", height: `${h}%` }}
      className={`flex-1 rounded-sm transition-colors duration-300 ${
        active
          ? "bg-[var(--color-electric-blue)] shadow-[0_0_12px_rgba(59,130,246,0.6)]"
          : "bg-white/12 hover:bg-white/22"
      }`}
    />
  );
}

/* ── CARD 1 — Campaign Overview ─────────────────── */
function CardCampaign() {
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: TrendingUp, label: "Total ROAS", value: "4.8×", sub: "vs 2.1× last Q", trend: "128%", accent: true },
          { icon: MousePointer2, label: "Click-Through", value: "8.4%", sub: "Avg: 2.1%", trend: "4×" },
          { icon: Globe2, label: "Reach / Month", value: "2.3M", sub: "12 markets", trend: "18%" },
          { icon: BarChart3, label: "Revenue Driven", value: "$12M+", sub: "Cumulative", trend: "34%" },
        ].map(({ icon: Icon, label, value, sub, trend, accent }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={`relative rounded-2xl p-4 border overflow-hidden group cursor-default ${
              accent
                ? "bg-[var(--color-electric-blue)]/10 border-[var(--color-electric-blue)]/35 shadow-[0_0_25px_rgba(59,130,246,0.12)]"
                : "bg-white/[0.04] border-white/8 hover:border-white/14"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accent ? "bg-[var(--color-electric-blue)]/20" : "bg-white/8"}`}>
                <Icon size={14} className={accent ? "text-[var(--color-electric-blue)]" : "text-white/50"} />
              </div>
              <TrendBadge value={trend} />
            </div>
            <div className={`text-xl font-bold tracking-tighter ${accent ? "text-[var(--color-electric-blue)]" : "text-white"}`}>{value}</div>
            <div className="text-white/35 text-[0.6rem] font-bold uppercase tracking-widest">{label}</div>
            <div className="text-white/20 text-[0.55rem] mt-0.5">{sub}</div>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="bg-white/[0.03] border border-white/6 rounded-2xl p-4 flex-1"
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-white/45 text-[0.6rem] font-bold uppercase tracking-widest">Monthly Growth</span>
          <span className="text-emerald-400 text-[0.6rem] font-bold">+34% MoM</span>
        </div>
        <div className="flex items-end gap-1.5 h-12">
          {[28,38,33,52,45,68,58,82,72,88,80,100].map((h,i)=>(
            <Bar key={i} h={h} active={i===11} delay={0.4+i*0.04} />
          ))}
        </div>
        <div className="flex justify-between mt-1.5">
          {["J","F","M","A","M","J","J","A","S","O","N","D"].map(m=>(
            <span key={m} className="text-white/18 text-[0.48rem] font-bold">{m}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ── CARD 2 — Social Media Performance ──────────── */
function CardSocial() {
  const platforms = [
    { icon: Tv2, name: "Instagram", followers: "1.2M", growth: "+18K", rate: "5.4%", bar: 85 },
    { icon: Video, name: "YouTube", followers: "480K", growth: "+6.2K", rate: "3.8%", bar: 60 },
    { icon: Target, name: "TikTok", followers: "920K", growth: "+42K", rate: "8.1%", bar: 78 },
    { icon: Users, name: "LinkedIn", followers: "310K", growth: "+3.1K", rate: "2.9%", bar: 42 },
  ];
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between bg-white/[0.03] border border-white/6 rounded-2xl px-4 py-3">
        <div>
          <div className="text-white/40 text-[0.6rem] font-bold uppercase tracking-widest mb-0.5">Total Followers</div>
          <div className="text-2xl font-bold text-white tracking-tighter">2.91M</div>
        </div>
        <div className="text-right">
          <TrendBadge value="69K this week" />
          <div className="text-white/25 text-[0.55rem] mt-1">Across all platforms</div>
        </div>
      </div>
      <div className="flex flex-col gap-2 flex-1">
        {platforms.map(({ icon: Icon, name, followers, growth, rate, bar }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.09, duration: 0.45 }}
            className="bg-white/[0.03] border border-white/6 rounded-xl px-4 py-3 flex items-center gap-3 hover:border-white/12 transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-white/6 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-electric-blue)]/15 transition-colors">
              <Icon size={15} className="text-white/50 group-hover:text-[var(--color-electric-blue)] transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white/70 text-xs font-bold">{name}</span>
                <span className="text-white/35 text-[0.6rem]">{followers}</span>
              </div>
              <div className="w-full bg-white/8 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${bar}%` }}
                  transition={{ delay: 0.3 + i * 0.09, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[var(--color-electric-blue)] to-blue-300"
                />
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-emerald-400 text-[0.6rem] font-bold">{growth}</div>
              <div className="text-white/25 text-[0.55rem]">{rate} eng.</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── CARD 3 — SEO Rankings ───────────────────────── */
function CardSEO() {
  const keywords = [
    { term: "digital marketing agency", pos: 1, change: +3, vol: "22K" },
    { term: "brand strategy studio", pos: 2, change: +1, vol: "8.1K" },
    { term: "growth marketing partner", pos: 1, change: 0, vol: "5.4K" },
    { term: "content production agency", pos: 4, change: +6, vol: "12K" },
    { term: "performance marketing firm", pos: 3, change: +2, vol: "9.7K" },
  ];
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "DA Score", value: "78", icon: Search },
          { label: "#1 Rankings", value: "34", icon: TrendingUp },
          { label: "Organic Traffic", value: "142K", icon: Globe2 },
        ].map(({ label, value, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white/[0.04] border border-white/8 rounded-xl p-3 text-center hover:border-[var(--color-electric-blue)]/30 transition-colors group"
          >
            <Icon size={14} className="text-white/30 group-hover:text-[var(--color-electric-blue)] mx-auto mb-1.5 transition-colors" />
            <div className="text-lg font-bold text-white tracking-tighter">{value}</div>
            <div className="text-white/30 text-[0.55rem] font-bold uppercase tracking-wider">{label}</div>
          </motion.div>
        ))}
      </div>
      <div className="bg-white/[0.03] border border-white/6 rounded-2xl p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white/45 text-[0.6rem] font-bold uppercase tracking-widest">Keyword Rankings</span>
          <TrendBadge value="12 improved" />
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {keywords.map(({ term, pos, change, vol }, i) => (
            <motion.div
              key={term}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.07 }}
              className="flex items-center gap-3 py-1.5 border-b border-white/[0.04] last:border-0"
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${pos === 1 ? "bg-[var(--color-electric-blue)]/20 text-[var(--color-electric-blue)]" : "bg-white/6 text-white/50"}`}>
                #{pos}
              </div>
              <span className="text-white/60 text-xs flex-1 truncate">{term}</span>
              <span className="text-white/25 text-[0.58rem]">{vol}/mo</span>
              <span className={`text-[0.58rem] font-bold ${change > 0 ? "text-emerald-400" : change < 0 ? "text-rose-400" : "text-white/25"}`}>
                {change > 0 ? `↑${change}` : change < 0 ? `↓${Math.abs(change)}` : "–"}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── CARD 4 — Email Marketing ────────────────────── */
function CardEmail() {
  const sequences = [
    { name: "Welcome Series", open: 68, click: 24, conv: 12, status: "live" },
    { name: "Cart Abandon", open: 54, click: 31, conv: 18, status: "live" },
    { name: "Re-Engagement", open: 41, click: 15, conv: 7, status: "paused" },
    { name: "Post-Purchase", open: 72, click: 28, conv: 22, status: "live" },
  ];
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Open Rate", value: "42.6%", trend: "2× industry", up: true },
          { label: "Click Rate", value: "18.3%", trend: "3.4× avg", up: true },
          { label: "Emails Sent", value: "1.4M", trend: "This quarter", up: true },
          { label: "Unsubscribe", value: "0.08%", trend: "Very low", up: false },
        ].map(({ label, value, trend, up }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white/[0.04] border border-white/8 rounded-xl p-3 hover:border-white/14 transition-colors"
          >
            <div className="flex items-center justify-between mb-1">
              <Mail size={12} className="text-white/30" />
              <TrendBadge value={trend} up={up} />
            </div>
            <div className="text-lg font-bold text-white tracking-tighter">{value}</div>
            <div className="text-white/30 text-[0.55rem] font-bold uppercase tracking-wider">{label}</div>
          </motion.div>
        ))}
      </div>
      <div className="bg-white/[0.03] border border-white/6 rounded-2xl p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white/45 text-[0.6rem] font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Zap size={10} className="text-[var(--color-electric-blue)]" /> Active Sequences
          </span>
          <LiveDot />
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {sequences.map(({ name, open, click, conv, status }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 + i * 0.07 }}
              className="flex items-center gap-3 py-1.5 border-b border-white/[0.04] last:border-0"
            >
              <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${status === "live" ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" : "bg-white/20"}`} />
              <span className="text-white/60 text-xs flex-1 truncate">{name}</span>
              <span className="text-white/35 text-[0.58rem]">{open}% open</span>
              <span className="text-[var(--color-electric-blue)] text-[0.58rem] font-bold">{conv}% conv</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── CAROUSEL SHELL ──────────────────────────────── */
const CARDS = [
  { id: "campaign", label: "Campaign", icon: BarChart3, component: CardCampaign },
  { id: "social",   label: "Social",   icon: Tv2,        component: CardSocial   },
  { id: "seo",      label: "SEO",      icon: Search,     component: CardSEO      },
  { id: "email",    label: "Email",    icon: Mail,       component: CardEmail    },
];

type Direction = "next" | "prev";

const variants = {
  enter: (dir: Direction) => ({
    rotateY: dir === "next" ? 90 : -90,
    opacity: 0,
    scale: 0.88,
    filter: "blur(6px)",
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
  exit: (dir: Direction) => ({
    rotateY: dir === "next" ? -90 : 90,
    opacity: 0,
    scale: 0.88,
    filter: "blur(6px)",
    transition: { duration: 0.4, ease: "easeIn" as const },
  }),
};

export function DashboardCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<Direction>("next");

  // Auto-rotate every 6s
  useEffect(() => {
    const t = setInterval(() => {
      setDirection("next");
      setActive((p) => (p + 1) % CARDS.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const go = (dir: Direction) => {
    setDirection(dir);
    setActive((p) =>
      dir === "next" ? (p + 1) % CARDS.length : (p - 1 + CARDS.length) % CARDS.length
    );
  };

  const goTo = (i: number) => {
    setDirection(i > active ? "next" : "prev");
    setActive(i);
  };

  const Card = CARDS[active].component;

  return (
    <div className="relative w-full select-none">
      {/* Outer glow frame */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[var(--color-electric-blue)]/15 via-transparent to-[var(--color-deep-blue)]/15 blur-sm pointer-events-none" />

      <div className="relative bg-[#080808] border border-white/10 rounded-3xl overflow-hidden" style={{ perspective: "1200px" }}>

        {/* ── Top bar ── */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-white/6">
          <div className="flex items-center gap-2">
            <LiveDot />
            <span className="text-white/45 text-[0.62rem] font-bold uppercase tracking-widest">
              {CARDS[active].label} Dashboard
            </span>
          </div>
          {/* Tab pills */}
          <div className="flex items-center gap-1">
            {CARDS.map(({ icon: Icon, label }, i) => (
              <button
                key={label}
                onClick={() => goTo(i)}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  i === active
                    ? "bg-[var(--color-electric-blue)]/20 border border-[var(--color-electric-blue)]/40 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                    : "bg-white/5 border border-transparent hover:bg-white/10"
                }`}
                aria-label={label}
              >
                <Icon size={12} className={i === active ? "text-[var(--color-electric-blue)]" : "text-white/35"} />
              </button>
            ))}
          </div>
        </div>

        {/* ── Card content with 3D flip ── */}
        <div className="relative px-4 pt-4 pb-4 min-h-[420px]" style={{ perspective: "1200px" }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={active}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            >
              <Card />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Bottom nav ── */}
        <div className="flex items-center justify-between px-5 pb-4 pt-1 border-t border-white/5">
          {/* Dot indicators */}
          <div className="flex items-center gap-1.5">
            {CARDS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-400 ${
                  i === active
                    ? "w-6 h-1.5 bg-[var(--color-electric-blue)] shadow-[0_0_8px_rgba(59,130,246,0.7)]"
                    : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => go("prev")}
              className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center hover:border-[var(--color-electric-blue)]/50 hover:bg-[var(--color-electric-blue)]/10 transition-all duration-300 group"
            >
              <ChevronLeft size={14} className="text-white/40 group-hover:text-[var(--color-electric-blue)] transition-colors" />
            </button>
            <button
              onClick={() => go("next")}
              className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center hover:border-[var(--color-electric-blue)]/50 hover:bg-[var(--color-electric-blue)]/10 transition-all duration-300 group"
            >
              <ChevronRight size={14} className="text-white/40 group-hover:text-[var(--color-electric-blue)] transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
