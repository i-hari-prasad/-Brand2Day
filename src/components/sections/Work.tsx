"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { LiquidModal, ProjectData } from "@/components/ui/LiquidModal";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    title: "La Pino'z Pizza",
    category: "Influencer Marketing",
    year: "2024",
    result: "High Engagement",
    description: "Strategic influencer marketing campaigns to boost brand awareness and engagement.",
    image: "/images/lapinoz-pizza-logo.jpg",
    imageAlt: "La Pino'z Pizza",
    tags: ["Influencer", "Social", "Brand"],
    color: "#f26522",
  },
  {
    id: 2,
    title: "Burgafe",
    category: "Digital Marketing",
    year: "2024",
    result: "Increased Sales",
    description: "Comprehensive digital marketing strategy driving footfall and online orders.",
    image: "/images/burgafe-logo.jpg",
    imageAlt: "Burgafe",
    tags: ["Digital", "Ads", "Social"],
    color: "#ffb71b",
  },
  {
    id: 3,
    title: "Trendz Fitness",
    category: "Digital Marketing",
    year: "2024",
    result: "Membership Growth",
    description: "Targeted digital marketing campaigns to increase gym memberships and community engagement.",
    image: "/images/trendz-groups-logo.jpg",
    imageAlt: "Trendz Fitness",
    tags: ["Health", "Digital", "Growth"],
    color: "#00a859",
  },
  {
    id: 4,
    title: "Trendz Combat Arena",
    category: "Digital Marketing",
    year: "2024",
    result: "Event Bookings",
    description: "Performance marketing and social media strategies to boost arena bookings.",
    image: "/images/trendz-combat-logo.jpg",
    imageAlt: "Trendz Combat Arena",
    tags: ["Sports", "Digital", "Ads"],
    color: "#e31837",
  },
  {
    id: 5,
    title: "Trendz Physiotherapy",
    category: "Digital Marketing",
    year: "2024",
    result: "Lead Generation",
    description: "Digital presence optimization to generate local leads and patient bookings.",
    image: "/images/trendz-groups-logo.jpg",
    imageAlt: "Trendz Physiotherapy",
    tags: ["Wellness", "Digital", "Local"],
    color: "#00bce4",
  },
  {
    id: 6,
    title: "Nithyashree",
    category: "Video Editing",
    year: "2024",
    result: "Viral Content",
    description: "High-energy, dynamic video editing showcasing athletic journey and achievements.",
    image: "/images/nithyashree-photo.jpg",
    imageAlt: "Nithyashree Athlete",
    tags: ["Video", "Content", "Athlete"],
    color: "#8e44ad",
  }
];

/* ─────────────────────────────────────────────
   PROJECT CARD
───────────────────────────────────────────── */
function ProjectCard({ project, onClick, index }: { project: ProjectData; onClick: () => void; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative aspect-[4/5] md:aspect-[3/4] group cursor-pointer rounded-2xl overflow-hidden border border-white/5 bg-[#0A0C14] hover:bg-white/[0.04] transition-colors duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <div className="absolute inset-0 flex items-center justify-center p-10 transition-transform duration-700 ease-out group-hover:scale-110">
        <div className="relative w-full h-full max-w-[180px] max-h-[180px] md:max-w-[220px] md:max-h-[220px]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
      
      <motion.div
        animate={{ opacity: hovered ? 0.3 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${project.color}, transparent 60%)`,
        }}
      />

      <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform -rotate-45 group-hover:rotate-0">
        <ArrowUpRight size={20} className="text-white" />
      </div>

      <div className="absolute bottom-8 left-8 right-8 overflow-hidden">
        <div className="flex flex-col gap-2 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <h4 className="text-2xl md:text-3xl font-bold uppercase text-white tracking-wide">
            {project.title}
          </h4>
          <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            <span className="text-xs uppercase tracking-widest font-bold text-[var(--color-electric-blue)]">
              {project.category}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="text-xs uppercase tracking-widest text-white/50">
              {project.year}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SECTION
───────────────────────────────────────────── */
export function Work() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section id="work" className="py-24 md:py-32 bg-[#05070D] relative z-10 border-t border-white/5 noise-overlay">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest mb-3">
              Selected Work
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase">
              Case Studies
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <LiquidModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />
    </section>
  );
}
