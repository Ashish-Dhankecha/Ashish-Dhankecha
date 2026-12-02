"use client";

import React from "react";
import { HeroSection } from "@/components/portfolio/hero-section";
import { LabsSpotlight } from "@/components/portfolio/labs-spotlight";
import { AboutSection } from "@/components/portfolio/about-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { TechStackHelix } from "@/components/portfolio/tech-stack-helix";
import { HowIWorkSection } from "@/components/portfolio/how-i-work-section";
import { BackgroundSection } from "@/components/portfolio/background-section";
import { ContactSection } from "@/components/portfolio/contact-section";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <LabsSpotlight />
      <AboutSection />
      <ProjectsSection />
      <TechStackHelix />
      <HowIWorkSection />
      <BackgroundSection />
      <ContactSection />
    </div>
  );
}
