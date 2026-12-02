import React from "react";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { GazetteHeader } from "@/components/GazetteHeader";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { StackSection } from "@/components/StackSection";

export default function Home() {
  return (
    <div className="min-h-screen text-[#0D0D0D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-[#0D0D0D] focus:bg-[#0D0D0D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#E6E6E6]"
      >
        Skip to broadsheet content
      </a>

      <GazetteHeader />

      <main id="main-content">
        <HeroSection />
        <StackSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}
