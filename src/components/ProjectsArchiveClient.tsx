"use client";

import Link from "next/link";
import React, { useMemo, useRef, useState } from "react";
import {
  PROJECT_CASES,
  type ProjectCategory,
} from "@/data/portfolio";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  SearchIcon,
} from "./Icons";

const ARCHIVE_CATEGORIES: ProjectCategory[] = [
  "ALL",
  "AI & VISION",
  "AI & FULL-STACK",
  "SYSTEMS",
  "SECURITY",
];

export function ProjectsArchiveClient() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("ALL");
  const [query, setQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const isDefaultView = activeCategory === "ALL" && normalizedQuery === "";

  const filteredProjects = useMemo(() => {
    return PROJECT_CASES.filter((project) => {
      if (activeCategory !== "ALL" && project.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.category,
        project.role,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const featuredLead = isDefaultView ? PROJECT_CASES[0] : null;
  const tableRows = isDefaultView ? PROJECT_CASES.slice(1) : filteredProjects;

  const totalPad = PROJECT_CASES.length.toString().padStart(2, "0");
  const matchPad = filteredProjects.length.toString().padStart(2, "0");
  const ledgerPad = tableRows.length.toString().padStart(2, "0");

  const resetFilters = () => {
    setActiveCategory("ALL");
    setQuery("");
    window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  return (
    <div className="mx-auto max-w-[1360px] px-5 pb-16 sm:px-8 lg:px-12">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#241418]/20 py-3.5">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.07em] text-[#5E4A6C] uppercase transition-colors duration-150 ease-[var(--ease-editorial)] hover:text-[#241418]"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:-translate-x-0.5" />
          <span>Back to Home</span>
        </Link>

        <div className="rounded-[6px] border border-[#241418] bg-[#F3E4C6] px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#241418] uppercase tabular-nums">
          {totalPad} Repositories
        </div>
      </div>

      <section aria-labelledby="archive-headline" className="pt-8 pb-7">
        <h1
          id="archive-headline"
          className="font-display text-[2.35rem] leading-[1.06] font-bold tracking-[-0.02em] text-[#241418] text-balance sm:text-[3rem] lg:text-[3.4rem]"
        >
          Systems &amp; Architecture Archive
        </h1>
        <p className="mt-3 max-w-[66ch] text-[15px] leading-[1.58] text-[#4E3335] sm:text-[17px]">
          Every AI, computer vision, full-stack web, Rust desktop, OS scheduling, and browser security project from @sushil930.
        </p>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter projects archive by domain"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ARCHIVE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`rounded-[8px] border-2 border-[#241418] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase transition-colors ${
                    active
                      ? "bg-[#FAA85F] text-[#241418]"
                      : "bg-[#FBF2DE] text-[#241418] hover:bg-[#F3E4C6]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[340px]">
            <label htmlFor="archive-search" className="sr-only">
              Filter projects by technology stack or keyword
            </label>
            <input
              ref={searchInputRef}
              id="archive-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by stack or keyword..."
              className="w-full rounded-[8px] border-2 border-[#241418] bg-[#FBF2DE] py-2 pr-16 pl-3.5 text-[14px] text-[#241418] placeholder:text-[#4E3335]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="absolute top-1/2 right-8 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-[#241418] hover:opacity-70"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            ) : null}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#4E3335]"
            >
              <SearchIcon className="h-4 w-4" />
            </span>
          </div>
        </div>
      </section>

      {featuredLead && (
        <section
          aria-labelledby="featured-specimen-heading"
          className="cartoon-panel mb-9 overflow-hidden"
        >
          <div className="flex items-center justify-between border-b-2 border-[#241418] bg-[#CD7F64] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.07em] text-[#241418] uppercase tabular-nums">
            <span>Featured System · {featuredLead.indexNumber}</span>
            <span>
              {featuredLead.category} · {featuredLead.year}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:p-7">
              <div>
                <h2
                  id="featured-specimen-heading"
                  className="font-display text-[1.55rem] leading-[1.18] font-bold tracking-[-0.015em] text-[#241418] sm:text-[1.85rem]"
                >
                  <Link
                    href={`/projects/${featuredLead.slug}`}
                    className="hover:underline hover:decoration-2 hover:underline-offset-4"
                  >
                    {featuredLead.title}
                  </Link>
                </h2>

                <p className="mt-1.5 border-b border-[#241418]/20 pb-2.5 text-[14px] font-medium text-[#4E3335]">
                  {featuredLead.subtitle}
                </p>

                <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.6] text-[#241418]">
                  {featuredLead.summary}
                </p>

                <ul
                  aria-label={`${featuredLead.title} technologies`}
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {featuredLead.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[6px] border border-[#241418] bg-[#F3E4C6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#241418]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#241418]/20 pt-4">
                <Link
                  href={`/projects/${featuredLead.slug}`}
                  className="gold-button group inline-flex items-center gap-2 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase"
                >
                  <span>Open Case Study</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                </Link>

                <a
                  href={featuredLead.architectureNotes.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#5E4A6C] uppercase"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t-2 border-[#241418] bg-[#F3E4C6] lg:col-span-6 lg:border-t-0 lg:border-l-2">
              <ol className="grid flex-1 grid-cols-1 sm:grid-cols-2">
                {featuredLead.architecturePipeline.map((stage, idx) => {
                  const borderClasses =
                    idx === 0
                      ? ""
                      : idx === 1
                        ? "border-t sm:border-t-0 sm:border-l"
                        : idx === 2
                          ? "border-t"
                          : "border-t sm:border-l";

                  return (
                    <li
                      key={stage.step}
                      className={`border-[#241418]/20 p-5 ${borderClasses}`}
                    >
                      <div className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#5E4A6C] uppercase tabular-nums">
                        {stage.step} · {stage.stage}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[#241418]">
                        {stage.detail}
                      </p>
                    </li>
                  );
                })}
              </ol>
              <div className="border-t-2 border-[#241418] bg-[#5E4A6C] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.07em] text-[#FBF2DE] uppercase">
                {featuredLead.figureNumber} — System Execution Pipeline
              </div>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="specification-table-heading">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="specification-table-heading"
            className="font-display text-[1.35rem] font-bold tracking-[-0.01em] text-[#241418]"
          >
            {isDefaultView ? "All Repositories Ledger" : "Filtered Repositories"}
          </h2>
          <p
            role="status"
            aria-live="polite"
            className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#4E3335] uppercase tabular-nums"
          >
            {isDefaultView
              ? `Showing ${ledgerPad} ledger entries (+ 01 featured above) · ${totalPad} total`
              : `Showing ${matchPad} of ${totalPad} matching systems`}
          </p>
        </div>

        {tableRows.length > 0 ? (
          <div className="cartoon-panel overflow-hidden">
            <div className="hidden border-b-2 border-[#241418] bg-[#5E4A6C] font-mono text-[11px] font-semibold tracking-[0.08em] text-[#FBF2DE] uppercase lg:grid lg:grid-cols-12">
              <div className="px-3.5 py-3 lg:col-span-1">INDEX</div>
              <div className="border-l border-[#241418]/40 px-4 py-3 lg:col-span-4">
                SYSTEM &amp; SUBTITLE
              </div>
              <div className="border-l border-[#241418]/40 px-3.5 py-3 lg:col-span-2">
                DOMAIN
              </div>
              <div className="border-l border-[#241418]/40 px-4 py-3 lg:col-span-3">
                PRIMARY STACK
              </div>
              <div className="border-l border-[#241418]/40 px-4 py-3 text-right lg:col-span-2">
                CASE STUDY
              </div>
            </div>

            <ul className="divide-y-2 divide-[#241418]/20">
              {tableRows.map((project) => (
                <li
                  key={project.id}
                  className="grid grid-cols-1 transition-colors duration-150 hover:bg-[#F3E4C6] lg:grid-cols-12 lg:items-stretch"
                >
                  <div className="flex items-center justify-between px-4 pt-3.5 pb-1 font-mono text-[12px] font-semibold text-[#5E4A6C] tabular-nums lg:col-span-1 lg:justify-start lg:px-3.5 lg:py-4">
                    <span>{project.indexNumber}</span>
                    <span className="text-[11px] text-[#4E3335] lg:hidden">
                      {project.category} · {project.year}
                    </span>
                  </div>

                  <div className="px-4 py-1.5 lg:col-span-4 lg:border-l lg:border-[#241418]/15 lg:py-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-display text-[1.15rem] leading-snug font-bold text-[#241418] hover:underline hover:decoration-2 hover:underline-offset-4"
                    >
                      {project.title}
                    </Link>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#4E3335]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="hidden items-center border-l border-[#241418]/15 px-3.5 py-4 lg:col-span-2 lg:flex">
                    <span className="rounded-[6px] border border-[#241418] bg-[#CD7F64]/30 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#241418]">
                      {project.category}
                    </span>
                  </div>

                  <div className="px-4 py-2 font-mono text-[12px] text-[#241418] lg:col-span-3 lg:flex lg:items-center lg:border-l lg:border-[#241418]/15 lg:py-4">
                    {project.stack.slice(0, 3).join(" · ")}
                  </div>

                  <div className="px-4 pt-1 pb-3.5 lg:col-span-2 lg:flex lg:items-center lg:justify-end lg:border-l lg:border-[#241418]/15 lg:px-4 lg:py-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open case study for ${project.title}`}
                      className="group inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold tracking-[0.05em] text-[#5E4A6C] transition-colors duration-150 ease-[var(--ease-editorial)] hover:text-[#241418] hover:underline hover:underline-offset-4"
                    >
                      <span>Open Dossier</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[var(--ease-editorial)] motion-safe:group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="cartoon-panel-wash p-8 text-center">
            <p className="font-display text-[1.35rem] font-bold text-[#241418]">
              No matching systems in archive.
            </p>
            <p className="mt-1.5 text-[14px] text-[#4E3335]">
              Adjust the domain filter or search keyword to inspect all {totalPad} cataloged projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="gold-button mt-5 inline-flex items-center px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase"
            >
              Reset Archive Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
