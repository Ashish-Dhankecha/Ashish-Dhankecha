"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll";
import { ScrollProgressBar } from "@/components/pakcat/scroll-progress";
import { HeroSection } from "@/components/pakcat/hero-section";
import { AboutSection } from "@/components/pakcat/about-section";
import { EcosystemSection } from "@/components/pakcat/ecosystem-section";
import { ProjectsSection } from "@/components/pakcat/projects-section";
import { WritingSection } from "@/components/pakcat/writing-section";
import { EducationSection } from "@/components/pakcat/education-section";
import { ContactSection } from "@/components/pakcat/contact-section";

const AmbientParticles = dynamic(
  () => import("@/components/pakcat/ambient-particles").then((mod) => mod.AmbientParticles),
  { ssr: false }
);

export default function HomePage() {
  useEffect(() => {
    // Reset scroll to top on fresh load if no specific hash target
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-white text-neutral-900 selection:bg-black selection:text-white overflow-x-hidden font-sans">
        {/* Background 2.5D Canvas Particles & Lighting */}
        <AmbientParticles />
        <ScrollProgressBar />

        {/* Soft Ambient Light Glows */}
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_-5%,rgba(5,150,105,0.06),transparent_65%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_35%_at_50%_100%,rgba(5,150,105,0.04),transparent_60%)]"
          aria-hidden="true"
        />

        {/* Main Single-Page Sections */}
        <div className="relative z-10 flex flex-col">
          <HeroSection />
          <AboutSection />
          <EcosystemSection />
          <ProjectsSection />
          <WritingSection />
          <EducationSection />
          <ContactSection />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
