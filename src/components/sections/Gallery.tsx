"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const galleryItems = [
  { id: 1, type: "image", src: "/images/placeholder-01.svg", colSpan: "col-span-12 md:col-span-8", rowSpan: "row-span-2", alt: "Production shoot behind the scenes" },
  { id: 2, type: "image", src: "/images/placeholder-02.svg", colSpan: "col-span-12 md:col-span-4", rowSpan: "row-span-1", alt: "Studio lighting setup" },
  { id: 3, type: "image", src: "/images/placeholder-03.svg", colSpan: "col-span-12 md:col-span-4", rowSpan: "row-span-1", alt: "Editing suite" },
  { id: 4, type: "image", src: "/images/placeholder-04.svg", colSpan: "col-span-12 md:col-span-4", rowSpan: "row-span-1", alt: "Product photography" },
  { id: 5, type: "image", src: "/images/placeholder-05.svg", colSpan: "col-span-12 md:col-span-8", rowSpan: "row-span-1", alt: "Event coverage" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#05070D] relative z-10 border-t border-white/5 noise-overlay">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <p className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest mb-3">
            In Action
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase">
            Production Gallery
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-4 md:auto-rows-[250px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative group rounded-2xl overflow-hidden cursor-pointer bg-white/5 border border-white/10 ${item.colSpan} ${item.rowSpan}`}
              onClick={() => setSelectedImage(item.src)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="text-white" size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-50 text-white"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-6xl aspect-video rounded-xl overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(46,92,255,0.15)] cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={selectedImage} alt="Gallery view" fill className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
