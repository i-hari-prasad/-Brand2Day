"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { ExternalLink, MessageCircle, Camera } from "lucide-react";

const teamMembers = [
  {
    name: "Alex Carter",
    role: "Creative Director",
    image: "/images/placeholder-01.svg",
    bio: "Obsessed with finding the intersection between high fashion and digital grit. Has launched over 40 global campaigns.",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    name: "Sarah Jenkins",
    role: "Head of Strategy",
    image: "/images/placeholder-02.svg",
    bio: "Data-driven storyteller. Built growth engines for three unicorns before turning 30.",
    socials: { linkedin: "#", instagram: "#" }
  },
  {
    name: "Marcus Wei",
    role: "Lead Developer",
    image: "/images/placeholder-03.svg",
    bio: "WebGL wizard and performance purist. Treats every website like an interactive cinematic experience.",
    socials: { linkedin: "#", twitter: "#", instagram: "#" }
  },
  {
    name: "Elena Rostova",
    role: "Content Director",
    image: "/images/placeholder-04.svg",
    bio: "Former editorial director who knows exactly how to make a brand stop scrolling.",
    socials: { linkedin: "#" }
  }
];

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
}

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [flipped, setFlipped] = useState(false);

  // Mouse tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 20 });
  const sy = useSpring(my, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [0, 0]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [0, 0]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || flipped) return; // disable tilt when flipped
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="perspective-1200 aspect-[3/4] group cursor-pointer"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => {
        setFlipped(!flipped);
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="w-full h-full">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0, scale: flipped ? 1.01 : 1 }}
          transition={{ duration: 0.6 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full rounded-2xl"
        >
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden rounded-2xl border border-white/10 bg-[#0A0F1E] overflow-hidden group-hover:border-[var(--color-electric-blue)]/50 transition-colors duration-500 group-hover:shadow-[0_0_30px_rgba(46,92,255,0.2)]">
          <Image src={member.image} alt={member.name} fill className="object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h4 className="text-xl font-bold uppercase tracking-wide text-white mb-1">{member.name}</h4>
            <p className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest">{member.role}</p>
          </div>
        </div>

        {/* Back Face */}
        <div 
          className="absolute inset-0 backface-hidden rounded-2xl border border-[var(--color-electric-blue)] bg-[#0A0F1E] p-8 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(46,92,255,0.2)]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="w-16 h-16 rounded-full border border-white/20 mb-6 overflow-hidden relative">
             <Image src={member.image} alt={member.name} fill className="object-cover" />
          </div>
          <h4 className="text-lg font-bold uppercase tracking-wide text-white mb-1">{member.name}</h4>
          <p className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest mb-6">{member.role}</p>
          
          <p className="text-white/60 text-sm leading-relaxed mb-8 flex-grow flex items-center">{member.bio}</p>
          
          <div className="flex gap-4">
            {member.socials.linkedin && (
              <a href={member.socials.linkedin} onClick={e => e.stopPropagation()} className="text-white/40 hover:text-white transition-colors">
                <ExternalLink size={18} />
              </a>
            )}
            {member.socials.twitter && (
              <a href={member.socials.twitter} onClick={e => e.stopPropagation()} className="text-white/40 hover:text-white transition-colors">
                <MessageCircle size={18} />
              </a>
            )}
            {member.socials.instagram && (
              <a href={member.socials.instagram} onClick={e => e.stopPropagation()} className="text-white/40 hover:text-white transition-colors">
                <Camera size={18} />
              </a>
            )}
          </div>
        </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Team() {
  return (
    <section id="team" className="py-24 md:py-32 bg-[#05070D] relative z-10 border-t border-white/5 noise-overlay">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <p className="text-[var(--color-electric-blue)] text-xs font-bold uppercase tracking-widest mb-3">
            The Minds
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase">
            Meet the Team
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
