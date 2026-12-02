import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { GazetteHeader } from "@/components/GazetteHeader";
import { ArrowLeftIcon } from "@/components/Icons";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects Archive — AI Full-Stack Systems Gazette",
  description:
    "Complete catalog of real AI, computer vision, full-stack, Rust desktop, OS scheduling, and browser security repositories from github.com/sushil930.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen text-[#0D0D0D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-[#0D0D0D] focus:bg-[#0D0D0D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#E6E6E6]"
      >
        Skip to projects archive
      </a>

      <GazetteHeader />

      <main id="main-content">
        <ProjectsArchiveClient />
      </main>

      <footer className="ink-embedded mx-auto max-w-[1360px] px-5 pb-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 border-t-2 border-b border-[#0D0D0D] py-4 text-[12px] text-[#1B1B1A] sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-[11px] tracking-[0.06em] text-[#0D0D0D] uppercase">
            {PORTFOLIO_PROFILE.mastheadBrand} / {PORTFOLIO_PROFILE.mastheadPublication} · ARCHIVE EDITION
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[12px] text-[#363634]">
              {PORTFOLIO_PROFILE.projectsNotice}
            </span>
            <Link
              href="/"
              className="editorial-link inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tracking-[0.08em] text-[#0D0D0D] uppercase"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Return to Front Page</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
