import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { GazetteHeader } from "@/components/GazetteHeader";
import { ArrowLeftIcon } from "@/components/Icons";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects Archive — Sushil Patel | AI Full-Stack Developer",
  description:
    "Complete catalog of real AI, computer vision, full-stack, Rust desktop, OS scheduling, and browser security repositories from github.com/sushil930.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#FBF2DE] text-[#241418]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:border-2 focus:border-[#241418] focus:bg-[#FAA85F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#241418]"
      >
        Skip to projects archive
      </a>

      <GazetteHeader />

      <main id="main-content">
        <ProjectsArchiveClient />
      </main>

      <footer className="border-t-2 border-[#241418] bg-[#241418] text-[#FBF2DE]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-6 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="font-mono text-xs text-[#FAA85F]">
            {PORTFOLIO_PROFILE.brandName} · Projects archive
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs text-[#FBF2DE]/85">
              {PORTFOLIO_PROFILE.editableProfileNotice}
            </span>
            <Link
              href="/"
              className="focus-light editorial-link group inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#FBF2DE]"
            >
              <ArrowLeftIcon className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:-translate-x-0.5" />
              <span>Return home</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
