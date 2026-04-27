"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import FilmGrain from "@/components/FilmGrain";
import Navbar    from "@/components/Navbar";
import BioSection      from "@/components/sections/BioSection";
import TechForgeSection from "@/components/sections/TechForgeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import JourneySection  from "@/components/sections/JourneySection";
import ContactSection  from "@/components/sections/ContactSection";

// CinematicHero: contains the ONE canvas + loader + hero text + scroll scrub
const CinematicHero = dynamic(
  () => import("@/components/CinematicHero"),
  { ssr: false }
);

// Particle system — client only
const EmberCanvas = dynamic(
  () => import("@/components/EmberCanvas"),
  { ssr: false }
);

export default function HomePage() {
  const [scrollReady, setScrollReady] = useState(false);

  // Lock body scroll until hero is fully revealed
  useEffect(() => {
    document.body.style.overflow = scrollReady ? "auto" : "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, [scrollReady]);

  return (
    <>
      {/* ── Always-on layers ─────────────────────────────────── */}
      <FilmGrain />
      <EmberCanvas />
      <Navbar />

      {/* ── Cinematic Hero & Bio Wrapper ── */}
      <div id="hero-bio-wrapper" className="relative w-full z-0">
        {/* The canvas and text stick to the viewport here */}
        <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ zIndex: 0 }}>
          <CinematicHero onScrollReady={() => setScrollReady(true)} />
        </div>
        
        {/* Negative margin pulls this up so it scrolls over the sticky canvas from the start */}
        <div id="scroll-container" className="relative w-full -mt-[100vh]" style={{ zIndex: 5 }}>
          {/* Animation Spacer — allows the scroll animation to play out completely over 300vh */}
          <div id="animation-spacer" style={{ height: "300vh" }} />
          <BioSection />
          <TechForgeSection />
        </div>
      </div>

      {/* ── Normal Scrolling Pages Below ── */}
      <div className="relative w-full z-10" style={{ backgroundColor: "#030303", minHeight: "100vh" }}>
        <div style={{ height: "20vh" }} />
        <ProjectsSection />

        <div style={{ height: "20vh" }} />
        <JourneySection />
        <ContactSection />
      </div>
    </>
  );
}
