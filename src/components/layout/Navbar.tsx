"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Capabilities", href: "#capabilities" },
  { title: "Work", href: "#work" },
  { title: "Contact", href: "#contact" },
  { title: "About", href: "#about" },
];

// Individual nav link with animated underline draw
function NavLink({ title, href, index }: { title: string; href: string; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Magnetic strength={5}>
      <Link
        href={href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative text-xs uppercase tracking-widest font-bold text-white hover:text-[var(--color-electric-blue)] transition-colors duration-300 py-1"
      >
        {title}
        {/* Underline draw */}
        <motion.span
          initial={false}
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
          style={{ originX: "left" }}
          className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--color-electric-blue)] block"
        />
      </Link>
    </Magnetic>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastY, setLastY] = useState(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setIsScrolled(y > 50);
    if (y > lastY && y > 100) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    setLastY(y);
  });

  return (
    <>
      <motion.header
        animate={{ y: isHidden ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "py-4 bg-black/90 backdrop-blur-md border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "py-6 bg-transparent border-transparent"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo with stagger animation on mount */}
          <Link href="/" className="relative z-50 flex items-center gap-3 group">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-4 h-4 md:w-5 md:h-5 bg-[var(--color-electric-blue)] rounded-full shadow-[0_0_15px_rgba(255,0,51,0.6)]"
            />
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-black font-sans tracking-tight text-white leading-none group-hover:text-white/80 transition-colors duration-300"
            >
              Brand2Day
            </motion.span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              >
                <NavLink title={link.title} href={link.href} index={i} />
              </motion.div>
            ))}
          </nav>

          {/* Right CTA */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:block"
          >
            <Magnetic strength={10}>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new Event("openBookingModal"));
                }}
                className="group relative flex items-center gap-3 border border-white/20 text-white px-6 py-2 rounded-sm text-xs font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:border-[var(--color-electric-blue)] hover:text-[var(--color-electric-blue)] hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]"
              >
                {/* Background fill on hover */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                  style={{ originX: "left" }}
                  className="absolute inset-0 bg-[var(--color-electric-blue)]/10 pointer-events-none"
                />
                <span className="relative z-10 flex items-center gap-3">
                  Book a Slot
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </button>
            </Magnetic>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu — full-screen panel with staggered links */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center noise-overlay"
          >
            {/* Decorative glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-deep-blue)_0%,_transparent_60%)] opacity-15 pointer-events-none" />

            <nav className="flex flex-col items-center gap-8 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-bold tracking-widest uppercase text-white hover:text-[var(--color-electric-blue)] transition-colors duration-300 drop-shadow-[0_0_10px_rgba(59,130,246,0)] hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="mt-8"
              >
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    window.dispatchEvent(new Event("openBookingModal"));
                  }}
                  className="flex items-center gap-3 border border-[var(--color-electric-blue)] text-[var(--color-electric-blue)] px-8 py-4 rounded-sm text-sm uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-[var(--color-electric-blue)]/10 transition-colors"
                >
                  Book a Slot <ArrowRight size={16} />
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
