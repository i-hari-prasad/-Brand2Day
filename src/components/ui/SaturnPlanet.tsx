"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BarChart2, Feather, TrendingUp, Diamond } from "lucide-react";

const LABELS = [
  {
    icon: BarChart2,
    title: "Strategy",
    desc: "Signal with clarity",
    angle: -122,
    distance: 182,
    delay: 0.7,
    accent: "#7cb7ff",
  },
  {
    icon: Feather,
    title: "Story",
    desc: "Move the narrative",
    angle: -52,
    distance: 208,
    delay: 0.88,
    accent: "#5de0ff",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    desc: "Scale with momentum",
    angle: 34,
    distance: 220,
    delay: 1.02,
    accent: "#8cd7ff",
  },
  {
    icon: Diamond,
    title: "Identity",
    desc: "Leave a lasting mark",
    angle: 116,
    distance: 196,
    delay: 1.16,
    accent: "#8fb6ff",
  },
];

/* ─── Stars ─── */
function StarsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let W = 0, H = 0;
    type Star = { x: number; y: number; r: number; base: number; speed: number; phase: number };
    let stars: Star[] = [];

    const rebuild = () => {
      const p = canvas.parentElement;
      if (!p) return;
      W = p.clientWidth; H = p.clientHeight;
      canvas.width = W; canvas.height = H;
      stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.3 + 0.25,
        base: Math.random() * 0.5 + 0.08,
        speed: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
    };
    rebuild();
    const ro = new ResizeObserver(rebuild);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let t = 0, fc = 0;
    const tick = () => {
      rafRef.current = requestAnimationFrame(tick);
      fc++;
      if (fc % 3 !== 0) return;
      t += 0.04;
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        const a = s.base + s.base * 0.7 * Math.sin(t * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,212,255,${a.toFixed(2)})`;
        ctx.fill();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ─── Saturn ─── */
function SaturnCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    let W = 0, H = 0, cx = 0, cy = 0, R = 0;
    let ringInner = 0, ringOuter = 0, casR = 0;
    type Band = { r: number; t: number };
    let bands: Band[] = [];

    const rebuild = () => {
      const p = canvas.parentElement;
      if (!p) return;
      W = p.clientWidth; H = p.clientHeight;
      canvas.width = W; canvas.height = H;
      cx = W * 0.52; cy = H * 0.50;
      R = Math.min(W, H) * 0.34;
      ringInner = R * 1.26; ringOuter = R * 2.2;
      casR = ringInner + (ringOuter - ringInner) * 0.45;
      bands = [];
      for (let r = ringOuter; r >= ringInner; r -= 1.6) bands.push({ r, t: (r - ringInner) / (ringOuter - ringInner) });
    };
    rebuild();
    const ro = new ResizeObserver(rebuild);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const TILT = 0.32;
    const ROT_SPEED = (Math.PI * 2) / 60;
    const SHIMMER_SPEED = (Math.PI * 2) / 8;

    const tick = (ts: number) => {
      rafRef.current = requestAnimationFrame(tick);
      if (startRef.current === null) startRef.current = ts;
      const elapsed = (ts - startRef.current) / 1000;
      const rotPhase = elapsed * ROT_SPEED;
      const shimmerPhase = elapsed * SHIMMER_SPEED;

      ctx.clearRect(0, 0, W, H);

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.9);
      bg.addColorStop(0, "rgba(10,27,72,0.28)");
      bg.addColorStop(0.55, "rgba(4,12,38,0.10)");
      bg.addColorStop(1, "transparent");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 2.9, R * 2.9, 0, 0, Math.PI * 2);
      ctx.fill();

      const atmo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.24);
      atmo.addColorStop(0, "rgba(30,84,214,0.2)");
      atmo.addColorStop(0.55, "rgba(12,52,148,0.08)");
      atmo.addColorStop(1, "transparent");
      ctx.fillStyle = atmo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, TILT);
      for (const { r, t } of bands) {
        const al = 0.08 + t * 0.26 + 0.09 * Math.sin(t * Math.PI * 5 + shimmerPhase);
        const bl = Math.floor(118 + t * 102), gr = Math.floor(58 + t * 68);
        ctx.beginPath();
        ctx.arc(0, 0, r, Math.PI, Math.PI * 2);
        ctx.strokeStyle = `rgba(${gr},${gr + 18},${bl},${al.toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, casR, Math.PI, Math.PI * 2);
      ctx.strokeStyle = "rgba(0,0,0,0.62)";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();

      const hx = cx - R * 0.28 * Math.cos(rotPhase);
      const hy = cy - R * 0.28;
      const grad = ctx.createRadialGradient(hx, hy, R * 0.05, cx, cy, R);
      grad.addColorStop(0.0, "#ddedff");
      grad.addColorStop(0.08, "#77b1ff");
      grad.addColorStop(0.2, "#2b74d3");
      grad.addColorStop(0.43, "#0d4d9e");
      grad.addColorStop(0.65, "#071d4b");
      grad.addColorStop(0.84, "#030d27");
      grad.addColorStop(1, "#010517");

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = grad;
      ctx.fill();

      const bxOff = R * 0.09 * Math.sin(rotPhase);
      const atmoBands = [
        { y: -0.54, h: 0.07, c: "rgba(78,156,255,0.11)" },
        { y: -0.34, h: 0.06, c: "rgba(56,126,220,0.15)" },
        { y: -0.14, h: 0.08, c: "rgba(36,96,196,0.10)" },
        { y: 0.07, h: 0.09, c: "rgba(16,66,166,0.14)" },
        { y: 0.28, h: 0.07, c: "rgba(6,46,136,0.16)" },
        { y: 0.51, h: 0.06, c: "rgba(3,26,96,0.12)" },
      ];
      for (const b of atmoBands) {
        const by = cy + b.y * R;
        const bh = b.h * R;
        const bg2 = ctx.createLinearGradient(cx - R + bxOff, by, cx + R + bxOff, by);
        bg2.addColorStop(0, "transparent");
        bg2.addColorStop(0.25, b.c);
        bg2.addColorStop(0.75, b.c);
        bg2.addColorStop(1, "transparent");
        ctx.fillStyle = bg2;
        ctx.beginPath();
        ctx.ellipse(cx + bxOff, by, R * 0.98, bh, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const pol = ctx.createRadialGradient(cx, cy - R * 0.74, 0, cx, cy - R * 0.74, R * 0.42);
      pol.addColorStop(0, "rgba(140,200,255,0.15)");
      pol.addColorStop(1, "transparent");
      ctx.fillStyle = pol;
      ctx.fill();

      const trm = ctx.createRadialGradient(cx + R * 0.65, cy, 0, cx + R * 0.65, cy, R * 1.06);
      trm.addColorStop(0, "transparent");
      trm.addColorStop(0.52, "rgba(0,4,18,0.40)");
      trm.addColorStop(1, "rgba(0,1,8,0.86)");
      ctx.fillStyle = trm;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      const spX = cx - R * 0.28 * Math.cos(rotPhase);
      const spY = cy - R * 0.28;
      const spc = ctx.createRadialGradient(spX, spY, 0, spX, spY, R * 0.52);
      spc.addColorStop(0, "rgba(200,228,255,0.24)");
      spc.addColorStop(0.5, "rgba(140,188,255,0.06)");
      spc.addColorStop(1, "transparent");
      ctx.fillStyle = spc;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, TILT);
      for (const { r, t } of bands) {
        const al = 0.10 + t * 0.26 + 0.08 * Math.sin(t * Math.PI * 5 + shimmerPhase);
        const bl = Math.floor(118 + t * 102), gr = Math.floor(58 + t * 68);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI);
        ctx.strokeStyle = `rgba(${gr},${gr + 18},${bl},${al.toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, casR, 0, Math.PI);
      ctx.strokeStyle = "rgba(0,0,0,0.62)";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();

      const blm = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.08);
      blm.addColorStop(0, "rgba(36,96,218,0.00)");
      blm.addColorStop(0.62, "rgba(36,96,218,0.16)");
      blm.addColorStop(1, "transparent");
      ctx.fillStyle = blm;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.08, 0, Math.PI * 2);
      ctx.fill();

      const orbit = ctx.createRadialGradient(cx, cy, R * 1.25, cx, cy, R * 1.6);
      orbit.addColorStop(0, "rgba(67,111,255,0.04)");
      orbit.addColorStop(0.55, "rgba(67,111,255,0.08)");
      orbit.addColorStop(1, "transparent");
      ctx.fillStyle = orbit;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.38, R * 1.38 * TILT, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 4; i += 1) {
        const angle = elapsed * 0.32 + i * (Math.PI / 2);
        const sx = cx + Math.cos(angle) * R * 1.05;
        const sy = cy + Math.sin(angle) * R * 0.72;
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, R * 0.16);
        glow.addColorStop(0, "rgba(183,232,255,0.9)");
        glow.addColorStop(0.4, "rgba(67,111,255,0.32)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, R * 0.16, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ display: "block" }} />;
}

export function SaturnPlanet() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 85% at 65% 50%, #03102a 0%, #020716 48%, #000206 100%)",
        }}
      />
      <StarsCanvas />
      <SaturnCanvas />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10 pointer-events-none"
        style={{ boxShadow: "0 0 140px rgba(86,122,255,0.16)" }}
      />

      {LABELS.map(({ icon: Icon, title, desc, angle, distance, delay, accent }) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * distance;
        const y = Math.sin(rad) * distance;
        return (
          <motion.div
            key={title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay }}
            className="absolute left-1/2 top-1/2 z-20"
            style={{ width: 0, height: 0 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 24 + delay * 6, repeat: Infinity, ease: "linear" }}
              className="absolute"
              style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: [0, -4, 0] }}
                transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
                className="flex items-start gap-2.5 px-3.5 py-3 rounded-2xl border border-white/10 backdrop-blur-xl"
                style={{
                  background: "rgba(3,12,36,0.86)",
                  boxShadow: "0 10px 36px rgba(23,68,185,0.24), inset 0 1px 0 rgba(255,255,255,0.06)",
                  minWidth: 148,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: `color-mix(in srgb, ${accent} 22%, rgba(3,12,36,0.98))`,
                    border: `1px solid ${accent}55`,
                    boxShadow: `0 0 14px ${accent}50`,
                  }}
                >
                  <Icon size={13} style={{ color: accent }} />
                </div>
                <div>
                  <p className="text-white text-[0.72rem] font-bold tracking-[0.32em] uppercase leading-none mb-1">{title}</p>
                  <p className="text-white/60 text-[0.62rem] leading-snug whitespace-pre-line">{desc}</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
