"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

// Two overlapping curtain strips that wipe in/out for a cinematic reveal
const STRIPS = 5;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} className="flex-grow flex flex-col relative">
        {/* Page content fades in after curtain lifts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.6, ease: "easeInOut" }}
          className="flex-grow flex flex-col"
        >
          {children}
        </motion.div>

        {/* Curtain strips — enter: cover screen, exit: uncover screen */}
        <div className="page-curtain pointer-events-none">
          {Array.from({ length: STRIPS }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              exit={{ scaleY: 1 }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{
                position: "absolute",
                top: 0,
                left: `${(i / STRIPS) * 100}%`,
                width: `${100 / STRIPS}%`,
                height: "100%",
                transformOrigin: "top center",
                background: i % 2 === 0 ? "#050505" : "#0a0a0a",
              }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
