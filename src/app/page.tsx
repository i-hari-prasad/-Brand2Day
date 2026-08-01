"use client";

import { useEffect } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { StatsMarquee } from "@/components/sections/StatsMarquee";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, []);

  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Process />
      <Services />
      <Work />
      <StatsMarquee />
      <Team />
      <Testimonials />
      <Contact />
    </div>
  );
}
