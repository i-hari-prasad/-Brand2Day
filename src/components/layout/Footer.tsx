"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

const socialLinks = [
  { label: "Instagram", short: "IG", href: "#" },
  { label: "LinkedIn", short: "IN", href: "#" },
  { label: "X (Twitter)", short: "X", href: "#" },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <footer
      ref={ref}
      className="bg-[#000000] text-white border-t border-white/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none" />
      
      {/* CTA Section */}
      <div className="border-b border-white/5 relative z-10">
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-24">
          <motion.div 
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={containerVariants}
            className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10"
          >
            <motion.div variants={itemVariants} className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 uppercase">
                Ready to elevate your <span className="text-[var(--color-electric-blue)] italic">brand</span>?
              </h2>
              <p className="text-white/60 text-lg md:text-xl font-medium max-w-md">
                Let's collaborate to create digital experiences that leave a lasting impact.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <a 
                href="mailto:hello@brand2day.com"
                className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-[var(--color-electric-blue)] hover:text-white transition-all duration-300"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-6 md:px-12 py-16 relative z-10">
        <motion.div 
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
        >
          {/* Brand Info */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6 group">
              <div className="flex flex-col items-start cursor-pointer">
                <span className="text-3xl font-bold tracking-tighter uppercase leading-none group-hover:text-[var(--color-electric-blue)] transition-colors duration-300">
                  B2D
                </span>
                <span className="text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-electric-blue)]">
                  Brand2Day
                </span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-xs">
              A premium digital marketing agency dedicated to transforming brands through innovative strategies and creative excellence.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-6 opacity-80">Navigation</h4>
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-300 hover:translate-x-1 inline-block transform"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Socials */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-6 opacity-80">Socials</h4>
            <ul className="flex flex-col gap-4">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-white/60 hover:text-white text-sm font-medium transition-all duration-300"
                  >
                    <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[var(--color-electric-blue)] group-hover:text-white text-xs font-bold transition-colors duration-300">
                      {link.short}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-6 opacity-80">Contact</h4>
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:hello@brand2day.com"
                className="group flex items-center gap-3 text-white/60 hover:text-white text-sm font-medium transition-all duration-300"
              >
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[var(--color-electric-blue)] group-hover:text-white transition-colors duration-300">
                  <Mail size={14} />
                </span>
                <span>hello@brand2day.com</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 md:px-12 py-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-white/40"
          >
            <p>&copy; {new Date().getFullYear()} Brand2Day. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors duration-300">Terms of Service</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
