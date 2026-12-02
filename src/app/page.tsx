import React from "react";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { GazetteHeader } from "@/components/GazetteHeader";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FBF2DE] text-[#241418]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:border-2 focus:border-[#241418] focus:bg-[#FAA85F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#241418]"
      >
        Skip to portfolio content
      </a>

      <GazetteHeader />

      <main id="main-content">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
}
