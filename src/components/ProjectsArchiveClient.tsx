"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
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
  };

  return (
    <div className="mx-auto max-w-[1360px] px-5 pb-16 sm:px-8 lg:px-12">
      <div className="ink-embedded flex flex-wrap items-center justify-between gap-3 border-b border-[#0D0D0D] py-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#0D0D0D] uppercase transition-opacity hover:opacity-75"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
          <span>FRONT PAGE</span>
        </Link>

        <div className="font-mono text-[11px] tracking-[0.08em] text-[#363634] uppercase tabular-nums">
          [ ARCHIVE EDITION · {totalPad} REPOSITORIES ]
        </div>
      </div>

      <section aria-labelledby="archive-headline" className="pt-7 pb-6">
        <div className="ink-embedded">
          <h1
            id="archive-headline"
            className="font-display text-[2.35rem] leading-[1.04] font-bold tracking-[-0.025em] text-[#0D0D0D] text-balance sm:text-[3.1rem] lg:text-[3.65rem]"
          >
            Systems &amp; Architecture Index.
          </h1>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.55] text-[#1B1B1A] sm:text-[17px]">
            Production AI, computer vision, full-stack web, Rust desktop, OS scheduling, and security engineering repositories from @sushil930.
          </p>
        </div>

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
                  className={`border border-[#0D0D0D] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? "isolate bg-[#0D0D0D] text-[#E6E6E6]"
                      : "ink-embedded bg-transparent text-[#0D0D0D] hover:bg-[#0D0D0D]/[0.075]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="ink-embedded relative w-full lg:w-[340px]">
            <label htmlFor="archive-search" className="sr-only">
              Filter projects by technology stack or keyword
            </label>
            <input
              id="archive-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by stack or keyword..."
              className="w-full border border-[#0D0D0D] bg-[#0D0D0D]/[0.025] py-2 pr-16 pl-3 text-[13.5px] text-[#0D0D0D] placeholder:text-[#363634]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-8 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-[#0D0D0D] hover:opacity-70"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            ) : null}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#0D0D0D]"
            >
              <SearchIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </section>

      {featuredLead && (
        <section
          aria-labelledby="featured-specimen-heading"
          className="mb-8 border border-[#0D0D0D] bg-transparent"
        >
          <div className="ink-embedded flex items-center justify-between border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0D0D0D] uppercase tabular-nums">
            <span>FEATURED SPECIMEN · {featuredLead.indexNumber}</span>
            <span>
              {featuredLead.category} · {featuredLead.year}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="ink-embedded flex flex-col justify-between p-6 lg:col-span-6 lg:p-7">
              <div>
                <h2
                  id="featured-specimen-heading"
                  className="font-display text-[1.6rem] leading-[1.15] font-semibold tracking-[-0.015em] text-[#0D0D0D] sm:text-[1.9rem]"
                >
                  <Link
                    href={`/projects/${featuredLead.slug}`}
                    className="hover:underline hover:decoration-1 hover:underline-offset-4"
                  >
                    {featuredLead.title}
                  </Link>
                </h2>

                <p className="mt-1.5 border-b border-[#0D0D0D]/25 pb-2.5 text-[14px] font-medium text-[#1B1B1A]">
                  {featuredLead.subtitle}
                </p>

                <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.6] text-[#1B1B1A]">
                  {featuredLead.summary}
                </p>

                <ul
                  aria-label={`${featuredLead.title} technologies`}
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {featuredLead.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-2 py-0.5 font-mono text-[11px] text-[#0D0D0D]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#0D0D0D]/25 pt-4">
                <Link
                  href={`/projects/${featuredLead.slug}`}
                  className="group inline-flex items-center gap-2 border-b border-[#0D0D0D] pb-0.5 text-[14.5px] font-medium text-[#0D0D0D] transition-opacity hover:opacity-75"
                >
                  <span>Open Case Study</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                </Link>

                <a
                  href={featuredLead.architectureNotes.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#363634] uppercase"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="ink-embedded flex flex-col justify-between border-t border-[#0D0D0D] bg-transparent lg:col-span-6 lg:border-t-0 lg:border-l">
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
                      className={`border-[#0D0D0D]/25 p-5 ${borderClasses}`}
                    >
                      <div className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#363634] uppercase tabular-nums">
                        {stage.step} · {stage.stage}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.52] text-[#1B1B1A]">
                        {stage.detail}
                      </p>
                    </li>
                  );
                })}
              </ol>
              <div className="border-t border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-4 py-2 font-mono text-[11px] tracking-[0.07em] text-[#0D0D0D] uppercase">
                {featuredLead.figureNumber} — SYSTEM EXECUTION PIPELINE
              </div>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="specification-table-heading">
        <div className="ink-embedded mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="specification-table-heading"
            className="text-[1.0625rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
          >
            {isDefaultView ? "SYSTEMS SPECIFICATION LEDGER" : "FILTERED SYSTEMS LEDGER"}
          </h2>
          <p
            role="status"
            aria-live="polite"
            className="font-mono text-[11px] tracking-[0.07em] text-[#363634] uppercase tabular-nums"
          >
            {isDefaultView
              ? `SHOWING ${ledgerPad} LEDGER ENTRIES (+ 01 FEATURED ABOVE) · ${totalPad} TOTAL`
              : `SHOWING ${matchPad} OF ${totalPad} MATCHING SYSTEMS`}
          </p>
        </div>

        {tableRows.length > 0 ? (
          <div className="ink-embedded border-y border-[#0D0D0D]">
            <div className="hidden border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0D0D0D] uppercase lg:grid lg:grid-cols-12">
              <div className="px-3.5 py-2.5 lg:col-span-1">INDEX</div>
              <div className="border-l border-[#0D0D0D] px-4 py-2.5 lg:col-span-4">
                SYSTEM &amp; SUBTITLE
              </div>
              <div className="border-l border-[#0D0D0D] px-3.5 py-2.5 lg:col-span-2">
                DOMAIN
              </div>
              <div className="border-l border-[#0D0D0D] px-4 py-2.5 lg:col-span-3">
                PRIMARY STACK
              </div>
              <div className="border-l border-[#0D0D0D] px-4 py-2.5 text-right lg:col-span-2">
                DOSSIER
              </div>
            </div>

            <ul className="divide-y divide-[#0D0D0D]">
              {tableRows.map((project) => (
                <li
                  key={project.id}
                  className="grid grid-cols-1 transition-colors duration-150 hover:bg-[#0D0D0D]/[0.045] lg:grid-cols-12 lg:items-stretch"
                >
                  <div className="flex items-center justify-between px-4 pt-3.5 pb-1 font-mono text-[12px] font-medium text-[#0D0D0D] tabular-nums lg:col-span-1 lg:justify-start lg:px-3.5 lg:py-3.5">
                    <span>{project.indexNumber}</span>
                    <span className="text-[11px] text-[#363634] lg:hidden">
                      {project.category} · {project.year}
                    </span>
                  </div>

                  <div className="px-4 py-1.5 lg:col-span-4 lg:border-l lg:border-[#0D0D0D] lg:py-3.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-display text-[1.125rem] leading-snug font-semibold text-[#0D0D0D] hover:underline hover:decoration-1 hover:underline-offset-4"
                    >
                      {project.title}
                    </Link>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#363634]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="hidden items-center border-l border-[#0D0D0D] px-3.5 py-3.5 font-mono text-[11px] tracking-[0.06em] text-[#0D0D0D] uppercase lg:col-span-2 lg:flex">
                    {project.category}
                  </div>

                  <div className="px-4 py-2 font-mono text-[12px] text-[#1B1B1A] lg:col-span-3 lg:flex lg:items-center lg:border-l lg:border-[#0D0D0D] lg:py-3.5">
                    {project.stack.slice(0, 3).join(" · ")}
                  </div>

                  <div className="px-4 pt-1 pb-3.5 lg:col-span-2 lg:flex lg:items-center lg:justify-end lg:border-l lg:border-[#0D0D0D] lg:px-4 lg:py-3.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open case study for ${project.title}`}
                      className="group inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium tracking-[0.05em] text-[#0D0D0D] hover:underline hover:underline-offset-4"
                    >
                      <span>Open Dossier</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="border border-[#0D0D0D] bg-[#0D0D0D]/[0.045] p-8 text-center">
            <p className="ink-embedded font-display text-[1.35rem] font-semibold text-[#0D0D0D]">
              No matching systems in archive.
            </p>
            <p className="ink-embedded mt-1.5 text-[14px] text-[#363634]">
              Adjust the domain filter or search keyword to inspect all {totalPad} cataloged projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="paper-button mt-5 inline-flex items-center px-4 py-2 font-mono text-[11px] font-medium tracking-[0.08em] uppercase"
            >
              Reset Archive Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
